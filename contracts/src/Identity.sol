// SPDX-License-Identifier: MIT
pragma solidity ^0.8.33;

/**
 * @title Identity
 * @author JAT Team
 * @notice Manages blockchain identities for the Job Application Tracker.
 * @dev Each wallet address can own exactly one identity.
 *      This contract only manages identity lifecycle and profile metadata.
 *      Reputation, Verification, Applications, and Activity Logs
 *      are handled by their own dedicated contracts.
 */
contract Identity {

    /*//////////////////////////////////////////////////////////////
                                ERRORS
    //////////////////////////////////////////////////////////////*/

    error IdentityAlreadyExists();
    error IdentityDoesNotExist();
    error IdentityAlreadyActive();
    error IdentityAlreadyRevoked();
    error Unauthorized();
    error InvalidResumeHash();

    /*//////////////////////////////////////////////////////////////
                                 ENUMS
    //////////////////////////////////////////////////////////////*/

    enum IdentityStatus {
        None,
        Active,
        Revoked
    }

    /*//////////////////////////////////////////////////////////////
                                STRUCTS
    //////////////////////////////////////////////////////////////*/

    struct IdentityData {
        uint256 identityId;
        address wallet;
        bytes32 resumeHash;
        uint256 createdAt;
        uint256 updatedAt;
        IdentityStatus status;
        bool exists;
    }

/*//////////////////////////////////////////////////////////////
                            EVENTS
//////////////////////////////////////////////////////////////*/

event IdentityRegistered(
    uint256 indexed identityId,
    address indexed wallet
);
event IdentityRevoked(
    uint256 indexed identityId,
    address indexed wallet
);

event IdentityReactivated(
    uint256 indexed identityId,
    address indexed wallet
);

event ResumeUpdated(
    uint256 indexed identityId,
    bytes32 newResumeHash
);

    /*//////////////////////////////////////////////////////////////
                            STATE VARIABLES
    //////////////////////////////////////////////////////////////*/

    uint256 private nextIdentityId = 1;

    mapping(address => IdentityData) private identities;

    mapping(uint256 => address) private identityOwners;
    
    function registerIdentity(bytes32 resumeHash) external {

    if (resumeHash == bytes32(0)) {
        revert InvalidResumeHash();
    }

    if (identities[msg.sender].exists) {
        revert IdentityAlreadyExists();
    }

    uint256 identityId = nextIdentityId;

    identities[msg.sender] = IdentityData({
        identityId: identityId,
        wallet: msg.sender,
        resumeHash: resumeHash,
        createdAt: block.timestamp,
        updatedAt: block.timestamp,
        status: IdentityStatus.Active,
        exists: true
    });

    identityOwners[identityId] = msg.sender;

    emit IdentityRegistered(identityId, msg.sender);

    nextIdentityId++;
}
function revokeIdentity() external {
    IdentityData storage identity = identities[msg.sender];

    if (!identity.exists) {
        revert IdentityDoesNotExist();
    }

    if (identity.status == IdentityStatus.Revoked) {
        revert IdentityAlreadyRevoked();
    }

    identity.status = IdentityStatus.Revoked;
    identity.updatedAt = block.timestamp;

    emit IdentityRevoked(identity.identityId, msg.sender);
}

function reactivateIdentity() external {
    IdentityData storage identity = identities[msg.sender];

    if (!identity.exists) {
        revert IdentityDoesNotExist();
    }

    if (identity.status != IdentityStatus.Revoked) {
    revert IdentityAlreadyActive();
}

    identity.status = IdentityStatus.Active;
    identity.updatedAt = block.timestamp;

    emit IdentityReactivated(identity.identityId, msg.sender);
}

function updateResumeHash(bytes32 newResumeHash) external {
    if (newResumeHash == bytes32(0)) {
        revert InvalidResumeHash();
    }

    IdentityData storage identity = identities[msg.sender];

    if (!identity.exists) {
        revert IdentityDoesNotExist();
    }

    if (identity.status != IdentityStatus.Active) {
        revert Unauthorized();
    }

    identity.resumeHash = newResumeHash;
    identity.updatedAt = block.timestamp;

    emit ResumeUpdated(identity.identityId, newResumeHash);
}

function getMyIdentity() external view returns (IdentityData memory) {
    if (!identities[msg.sender].exists) {
        revert IdentityDoesNotExist();
    }

    return identities[msg.sender];
}

function getIdentityById(uint256 identityId)
    external
    view
    returns (IdentityData memory)
{
    address owner = identityOwners[identityId];

    if (owner == address(0)) {
        revert IdentityDoesNotExist();
    }

    return identities[owner];
}

function identityExists(address wallet)
    external
    view
    returns (bool)
{
    return identities[wallet].exists;
}

function getIdentityStatus(address wallet)
    external
    view
    returns (IdentityStatus)
{
    if (!identities[wallet].exists) {
        revert IdentityDoesNotExist();
    }

    return identities[wallet].status;
}
}