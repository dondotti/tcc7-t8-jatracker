// SPDX-License-Identifier: MIT
pragma solidity ^0.8.33;

interface IIdentity {
    enum IdentityStatus {
        None,
        Active,
        Revoked
    }

    function identityExists(address wallet)
        external
        view
        returns (bool);

    function getIdentityStatus(address wallet)
        external
        view
        returns (IdentityStatus);
}
/**
 * @title Application
 * @author JAT Team
 * @notice Manages the lifecycle of job applications on-chain.
 *
 * @dev
 * This contract stores immutable proofs and lifecycle records for
 * job applications while sensitive information remains off-chain.
 *
 * Off-chain examples:
 * - Company name
 * - Job title
 * - Resume
 * - Cover letter
 * - Recruiter information
 * - Personal notes
 *
 * On-chain:
 * - Application ownership
 * - Application proof hash
 * - Lifecycle status
 * - Immutable timeline
 * - Timestamps
 */
contract Application {

    IIdentity public immutable identity;

        constructor(address identityAddress) {
        identity = IIdentity(identityAddress);
    }

    /*//////////////////////////////////////////////////////////////
                                ERRORS
    //////////////////////////////////////////////////////////////*/

    error InvalidApplication();
    error InvalidApplicationHash();
    error DuplicateApplicationHash();
    error Unauthorized();
    error ApplicationFinalized();
    error InvalidStatusTransition();
    error StatusAlreadySet();
    error InvalidIndex();
    error IdentityRequired();

    /*//////////////////////////////////////////////////////////////
                                ENUMS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Current application lifecycle stage.
     */
    enum ApplicationStatus {
        Applied,
        InterviewScheduled,
        InterviewCompleted,
        OfferReceived,
        Accepted,
        Rejected,
        Withdrawn
    }

    /**
     * @notice Type of action stored in the application timeline.
     */
    enum TimelineAction {
        ApplicationCreated,
        StatusUpdated,
        HashUpdated
    }

    /*//////////////////////////////////////////////////////////////
                                STRUCTS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Stores the latest state of an application.
     */
    struct ApplicationRecord {

        /// Unique application identifier.
        uint256 applicationId;

        /// Wallet that owns the application.
        address applicant;

        /// Latest proof hash.
        bytes32 applicationHash;

        /// Creation timestamp.
        uint256 createdAt;

        /// Last modification timestamp.
        uint256 updatedAt;

        /// Current application status.
        ApplicationStatus status;
    }

    /**
     * @notice Immutable history entry.
     *
     * Every important action creates exactly
     * one timeline entry.
     */
    struct TimelineEntry {

        /// Type of action performed.
        TimelineAction action;

        /// Status after the action.
        ApplicationStatus status;

        /// Proof hash after the action.
        bytes32 applicationHash;

        /// Wallet responsible.
        address actor;

        /// Block timestamp.
        uint256 timestamp;
    }

    /*//////////////////////////////////////////////////////////////
                                EVENTS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Emitted when an application is created.
     */
    event ApplicationRegistered(
        uint256 indexed applicationId,
        address indexed applicant,
        bytes32 indexed applicationHash
    );

    /**
     * @notice Emitted when application status changes.
     */
    event ApplicationStatusUpdated(
        uint256 indexed applicationId,
        ApplicationStatus previousStatus,
        ApplicationStatus newStatus,
        uint256 timestamp
    );

    /**
     * @notice Emitted when proof hash changes.
     */
    event ApplicationHashUpdated(
        uint256 indexed applicationId,
        bytes32 previousHash,
        bytes32 newHash,
        uint256 timestamp
    );

    /**
     * @notice Emitted for every timeline entry.
     */
    event TimelineRecorded(
        uint256 indexed applicationId,
        TimelineAction indexed action,
        address indexed actor,
        uint256 timestamp
    );

    /*//////////////////////////////////////////////////////////////
                            STORAGE
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Next application identifier.
     */
    uint256 private nextApplicationId = 1;

    /**
     * @notice applicationId => application
     */
    mapping(uint256 => ApplicationRecord)
        private applications;

    /**
     * @notice owner => application ids
     */
    mapping(address => uint256[])
        private userApplications;

    /**
     * @notice owner => application count
     */
    mapping(address => uint256)
        private applicationCount;

    /**
     * @notice applicationId => immutable timeline
     */
    mapping(uint256 => TimelineEntry[])
        private timelines;

    /*//////////////////////////////////////////////////////////////
                            MODIFIERS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Ensures the application exists.
     */
    modifier validApplication(uint256 applicationId) {
        if (applications[applicationId].applicationId == 0) {
            revert InvalidApplication();
        }
        _;
    }

    /**
     * @notice Restricts access to the application owner.
     */
    modifier onlyApplicant(uint256 applicationId) {
        if (applications[applicationId].applicant != msg.sender) {
            revert Unauthorized();
        }
        _;
    }

    /**
     * @notice Prevents modifications after an application
     * has reached a terminal state.
     */
    modifier notFinalized(uint256 applicationId) {
        ApplicationStatus status =
            applications[applicationId].status;

        if (
            status == ApplicationStatus.Accepted ||
            status == ApplicationStatus.Rejected ||
            status == ApplicationStatus.Withdrawn
        ) {
            revert ApplicationFinalized();
        }

        _;
    }

    /**
     * @notice Ensures a non-zero application hash.
     */
    modifier validHash(bytes32 applicationHash) {
        if (applicationHash == bytes32(0)) {
            revert InvalidApplicationHash();
        }

        _;
    }

    /*//////////////////////////////////////////////////////////////
                    INTERNAL HELPER FUNCTIONS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Returns a storage reference to an application.
     *
     * @dev
     * This function should only be called after
     * validApplication() has been executed.
     */
    function _application(
        uint256 applicationId
    )
        internal
        view
        returns (ApplicationRecord storage)
    {
        return applications[applicationId];
    }

    /**
     * @notice Records an immutable timeline entry.
     *
     * @dev
     * Every significant application action must
     * pass through this function.
     */
    function _recordTimeline(
        uint256 applicationId,
        TimelineAction action,
        ApplicationStatus status,
        bytes32 applicationHash
    )
        internal
    {
        timelines[applicationId].push(
            TimelineEntry({
                action: action,
                status: status,
                applicationHash: applicationHash,
                actor: msg.sender,
                timestamp: block.timestamp
            })
        );

        emit TimelineRecorded(
            applicationId,
            action,
            msg.sender,
            block.timestamp
        );
    }

    /**
     * @notice Registers ownership of a newly created application.
     */
    function _registerOwnership(
        address applicant,
        uint256 applicationId
    )
        internal
    {
        userApplications[applicant].push(
            applicationId
        );

        unchecked {
            applicationCount[applicant]++;
        }
    }

    /**
     * @notice Determines whether a status transition
     * is allowed.
     */
    function _isValidStatusTransition(
        ApplicationStatus current,
        ApplicationStatus next
    )
        internal
        pure
        returns (bool)
    {
        if (
            current == ApplicationStatus.Applied
        ) {
            return (
                next ==
                ApplicationStatus.InterviewScheduled ||
                next ==
                ApplicationStatus.Rejected ||
                next ==
                ApplicationStatus.Withdrawn
            );
        }

        if (
            current ==
            ApplicationStatus.InterviewScheduled
        ) {
            return (
                next ==
                ApplicationStatus.InterviewCompleted ||
                next ==
                ApplicationStatus.Rejected ||
                next ==
                ApplicationStatus.Withdrawn
            );
        }

        if (
            current ==
            ApplicationStatus.InterviewCompleted
        ) {
            return (
                next ==
                ApplicationStatus.OfferReceived ||
                next ==
                ApplicationStatus.Rejected ||
                next ==
                ApplicationStatus.Withdrawn
            );
        }

        if (
            current ==
            ApplicationStatus.OfferReceived
        ) {
            return (
                next ==
                ApplicationStatus.Accepted ||
                next ==
                ApplicationStatus.Rejected ||
                next ==
                ApplicationStatus.Withdrawn
            );
        }

        return false;
    }

    /*//////////////////////////////////////////////////////////////
                            CORE FUNCTIONS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Registers a new job application.
     *
     * @param applicationHash Cryptographic hash representing the off-chain
     * application data (IPFS, Arweave, etc.).
     *
     * Emits:
     * - ApplicationRegistered
     * - TimelineRecorded
     */
    function registerApplication(
        bytes32 applicationHash
    )
        external
        validHash(applicationHash)
    {
                if (
            !identity.identityExists(msg.sender) ||
            identity.getIdentityStatus(msg.sender) != IIdentity.IdentityStatus.Active
        ) {
            revert IdentityRequired();
        }
        uint256 applicationId = nextApplicationId;

        applications[applicationId] = ApplicationRecord({
            applicationId: applicationId,
            applicant: msg.sender,
            applicationHash: applicationHash,
            createdAt: block.timestamp,
            updatedAt: block.timestamp,
            status: ApplicationStatus.Applied
        });

        _registerOwnership(
            msg.sender,
            applicationId
        );

        _recordTimeline(
            applicationId,
            TimelineAction.ApplicationCreated,
            ApplicationStatus.Applied,
            applicationHash
        );

        emit ApplicationRegistered(
            applicationId,
            msg.sender,
            applicationHash
        );

        unchecked {
            ++nextApplicationId;
        }
    }

    /**
     * @notice Updates the lifecycle status of an application.
     *
     * Rules:
     * - Caller must own the application.
     * - Application must exist.
     * - Application must not be finalized.
     * - Status cannot remain the same.
     * - Lifecycle transition must be valid.
     *
     * Emits:
     * - ApplicationStatusUpdated
     * - TimelineRecorded
     */
    function updateApplicationStatus(
        uint256 applicationId,
        ApplicationStatus newStatus
    )
        external
        validApplication(applicationId)
        onlyApplicant(applicationId)
        notFinalized(applicationId)
    {
        ApplicationRecord storage application =
            _application(applicationId);

        if (application.status == newStatus) {
            revert StatusAlreadySet();
        }

        if (
            !_isValidStatusTransition(
                application.status,
                newStatus
            )
        ) {
            revert InvalidStatusTransition();
        }

        ApplicationStatus previousStatus =
            application.status;

        application.status = newStatus;
        application.updatedAt = block.timestamp;

        _recordTimeline(
            applicationId,
            TimelineAction.StatusUpdated,
            newStatus,
            application.applicationHash
        );

        emit ApplicationStatusUpdated(
            applicationId,
            previousStatus,
            newStatus,
            block.timestamp
        );
    }

        /**
     * @notice Updates the application's proof hash.
     *
     * @dev
     * The proof hash references off-chain application data
     * such as IPFS or Arweave content.
     *
     * Rules:
     * - Caller must own the application.
     * - Application must exist.
     * - Application must not be finalized.
     * - Hash cannot be zero.
     * - Hash must be different from the current hash.
     *
     * Emits:
     * - ApplicationHashUpdated
     * - TimelineRecorded
     */
    function updateApplicationHash(
        uint256 applicationId,
        bytes32 newApplicationHash
    )
        external
        validApplication(applicationId)
        onlyApplicant(applicationId)
        notFinalized(applicationId)
        validHash(newApplicationHash)
    {
        ApplicationRecord storage application =
            _application(applicationId);

        if (
            application.applicationHash ==
            newApplicationHash
        ) {
            revert DuplicateApplicationHash();
        }

        bytes32 previousHash =
            application.applicationHash;

        application.applicationHash =
            newApplicationHash;

        application.updatedAt =
            block.timestamp;

        _recordTimeline(
            applicationId,
            TimelineAction.HashUpdated,
            application.status,
            newApplicationHash
        );

        emit ApplicationHashUpdated(
            applicationId,
            previousHash,
            newApplicationHash,
            block.timestamp
        );
    }

    /*//////////////////////////////////////////////////////////////
                            VIEW FUNCTIONS
    //////////////////////////////////////////////////////////////*/

    /**
     * @notice Returns the complete application record.
     */
    function getApplicationById(
        uint256 applicationId
    )
        external
        view
        validApplication(applicationId)
        returns (ApplicationRecord memory)
    {
        return applications[applicationId];
    }

    /**
     * @notice Returns the current application status.
     */
    function getApplicationStatus(
        uint256 applicationId
    )
        external
        view
        validApplication(applicationId)
        returns (ApplicationStatus)
    {
        return applications[applicationId].status;
    }

    /**
     * @notice Returns the latest application proof hash.
     */
    function getApplicationHash(
        uint256 applicationId
    )
        external
        view
        validApplication(applicationId)
        returns (bytes32)
    {
        return applications[applicationId].applicationHash;
    }

    /**
     * @notice Returns the wallet address that owns
     * the application.
     */
    function getApplicationOwner(
        uint256 applicationId
    )
        external
        view
        validApplication(applicationId)
        returns (address)
    {
        return applications[applicationId].applicant;
    }

    /**
     * @notice Returns the application creation timestamp.
     */
    function getCreatedAt(
        uint256 applicationId
    )
        external
        view
        validApplication(applicationId)
        returns (uint256)
    {
        return applications[applicationId].createdAt;
    }

    /**
     * @notice Returns the application's last update timestamp.
     */
    function getUpdatedAt(
        uint256 applicationId
    )
        external
        view
        validApplication(applicationId)
        returns (uint256)
    {
        return applications[applicationId].updatedAt;
    }

    /**
     * @notice Returns every application ID owned
     * by the caller.
     */
    function getMyApplications()
        external
        view
        returns (uint256[] memory)
    {
        return userApplications[msg.sender];
    }

    /**
     * @notice Returns the total number of applications
     * owned by the caller.
     */
    function getApplicationCount()
        external
        view
        returns (uint256)
    {
        return applicationCount[msg.sender];
    }

    /**
     * @notice Returns an application ID
     * at the specified index.
     */
    function getApplicationByIndex(
        uint256 index
    )
        external
        view
        returns (uint256)
    {
        if (
            index >= applicationCount[msg.sender]
        ) {
            revert InvalidIndex();
        }

        return userApplications[msg.sender][index];
    }

    /**
     * @notice Returns true if an application exists.
     */
    function applicationExists(
        uint256 applicationId
    )
        external
        view
        returns (bool)
    {
        return
            applications[applicationId]
                .applicationId != 0;
    }
        /**
     * @notice Returns the complete immutable timeline
     * for an application.
     */
    function getApplicationTimeline(
        uint256 applicationId
    )
        external
        view
        validApplication(applicationId)
        returns (TimelineEntry[] memory)
    {
        return timelines[applicationId];
    }

    /**
     * @notice Returns the number of timeline entries
     * for an application.
     */
    function getTimelineLength(
        uint256 applicationId
    )
        external
        view
        validApplication(applicationId)
        returns (uint256)
    {
        return timelines[applicationId].length;
    }

    /**
     * @notice Returns a single timeline entry.
     *
     * @param applicationId The application identifier.
     * @param index The timeline entry index.
     */
    function getTimelineEntry(
        uint256 applicationId,
        uint256 index
    )
        external
        view
        validApplication(applicationId)
        returns (TimelineEntry memory)
    {
        if (
            index >= timelines[applicationId].length
        ) {
            revert InvalidIndex();
        }

        return timelines[applicationId][index];
    }
}