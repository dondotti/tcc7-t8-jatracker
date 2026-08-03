// SPDX-License-Identifier: MIT
pragma solidity ^0.8.33;

import {Test} from "forge-std/Test.sol";
import {Application} from "../src/Application.sol";
import {Identity} from "../src/Identity.sol";

contract ApplicationTest is Test {

    Application internal application;
    Identity internal identity;

    address internal alice = address(0x1);
    address internal bob = address(0x2);

    bytes32 internal constant HASH =
        keccak256("application-1");

    function setUp() public {
    identity = new Identity();
    application = new Application(address(identity));

    vm.prank(alice);

    identity.registerIdentity(
        keccak256("alice-resume")
    );
}

    function testRegisterApplication() public {

        vm.prank(alice);

        application.registerApplication(HASH);

        Application.ApplicationRecord memory record =
            application.getApplicationById(1);

        assertEq(record.applicationId, 1);
        assertEq(record.applicant, alice);
        assertEq(record.applicationHash, HASH);
        assertEq(
            uint256(record.status),
            uint256(Application.ApplicationStatus.Applied)
        );
    }

    function testCannotRegisterApplicationWithoutIdentity() public {

    vm.prank(bob);

    vm.expectRevert(
        Application.IdentityRequired.selector
    );

    application.registerApplication(HASH);
}

function testIdentityHolderCanRegisterApplication() public {

    vm.prank(alice);

    application.registerApplication(HASH);

    Application.ApplicationRecord memory record =
        application.getApplicationById(1);

    assertEq(record.applicant, alice);
    assertEq(record.applicationHash, HASH);
    assertEq(
        uint256(record.status),
        uint256(Application.ApplicationStatus.Applied)
    );
}

    function testCannotRegisterZeroHash() public {

        vm.prank(alice);

        vm.expectRevert(
            Application.InvalidApplicationHash.selector
        );

        application.registerApplication(bytes32(0));
    }

function testNonOwnerCannotUpdateStatus() public {

    vm.prank(alice);
    application.registerApplication(HASH);

    vm.prank(bob);

    vm.expectRevert(
        Application.Unauthorized.selector
    );

    application.updateApplicationStatus(
        1,
        Application.ApplicationStatus.InterviewScheduled
    );
}

function testNonOwnerCannotUpdateHash() public {

    vm.prank(alice);
    application.registerApplication(HASH);

    vm.prank(bob);

    vm.expectRevert(
        Application.Unauthorized.selector
    );

    application.updateApplicationHash(
        1,
        keccak256("new-hash")
    );
}

function testValidStatusTransition() public {

    vm.prank(alice);
    application.registerApplication(HASH);

    vm.prank(alice);

    application.updateApplicationStatus(
        1,
        Application.ApplicationStatus.InterviewScheduled
    );

    assertEq(
        uint256(
            application.getApplicationStatus(1)
        ),
        uint256(
            Application.ApplicationStatus
                .InterviewScheduled
        )
    );
}

function testInvalidStatusTransition() public {

    vm.prank(alice);
    application.registerApplication(HASH);

    vm.prank(alice);

    vm.expectRevert(
        Application.InvalidStatusTransition.selector
    );

    application.updateApplicationStatus(
        1,
        Application.ApplicationStatus.Accepted
    );
}

function testCannotSetSameStatus() public {

    vm.prank(alice);
    application.registerApplication(HASH);

    vm.prank(alice);

    vm.expectRevert(
        Application.StatusAlreadySet.selector
    );

    application.updateApplicationStatus(
        1,
        Application.ApplicationStatus.Applied
    );
}

function testAcceptedApplicationCannotBeModified() public {

    vm.startPrank(alice);

    application.registerApplication(HASH);

    application.updateApplicationStatus(
        1,
        Application.ApplicationStatus.InterviewScheduled
    );

    application.updateApplicationStatus(
        1,
        Application.ApplicationStatus.InterviewCompleted
    );

    application.updateApplicationStatus(
        1,
        Application.ApplicationStatus.OfferReceived
    );

    application.updateApplicationStatus(
        1,
        Application.ApplicationStatus.Accepted
    );

    vm.expectRevert(
        Application.ApplicationFinalized.selector
    );

    application.updateApplicationHash(
        1,
        keccak256("new-proof")
    );

    vm.stopPrank();
}

function testUpdateApplicationHash() public {

    vm.startPrank(alice);

    application.registerApplication(HASH);

    bytes32 newHash =
        keccak256("updated-application");

    application.updateApplicationHash(
        1,
        newHash
    );

    assertEq(
        application.getApplicationHash(1),
        newHash
    );

    vm.stopPrank();
}

function testCannotReuseApplicationHash() public {

    vm.startPrank(alice);

    application.registerApplication(HASH);

    vm.expectRevert(
        Application.DuplicateApplicationHash.selector
    );

    application.updateApplicationHash(
        1,
        HASH
    );

    vm.stopPrank();
}

function testCannotUpdateToZeroHash() public {

    vm.startPrank(alice);

    application.registerApplication(HASH);

    vm.expectRevert(
        Application.InvalidApplicationHash.selector
    );

    application.updateApplicationHash(
        1,
        bytes32(0)
    );

    vm.stopPrank();
}

function testUpdateTimestampChanges() public {

    vm.startPrank(alice);

    application.registerApplication(HASH);

    uint256 created =
        application.getCreatedAt(1);

    vm.warp(block.timestamp + 1 days);

    application.updateApplicationHash(
        1,
        keccak256("another-hash")
    );

    uint256 updated =
        application.getUpdatedAt(1);

    assertGt(updated, created);

    vm.stopPrank();
}

function testRegistrationCreatesTimelineEntry() public {

    vm.prank(alice);

    application.registerApplication(HASH);

    assertEq(
        application.getTimelineLength(1),
        1
    );
}

function testStatusUpdateAddsTimelineEntry() public {

    vm.startPrank(alice);

    application.registerApplication(HASH);

    application.updateApplicationStatus(
        1,
        Application.ApplicationStatus.InterviewScheduled
    );

    assertEq(
        application.getTimelineLength(1),
        2
    );

    vm.stopPrank();
}

function testHashUpdateAddsTimelineEntry() public {

    vm.startPrank(alice);

    application.registerApplication(HASH);

    application.updateApplicationHash(
        1,
        keccak256("new-hash")
    );

    assertEq(
        application.getTimelineLength(1),
        2
    );

    vm.stopPrank();
}

function testTimelineEntryContents() public {

    vm.prank(alice);

    application.registerApplication(HASH);

    Application.TimelineEntry memory entry =
        application.getTimelineEntry(1, 0);

    assertEq(
        uint256(entry.action),
        uint256(
            Application.TimelineAction
                .ApplicationCreated
        )
    );

    assertEq(
        uint256(entry.status),
        uint256(
            Application.ApplicationStatus.Applied
        )
    );

    assertEq(
        entry.applicationHash,
        HASH
    );

    assertEq(
        entry.actor,
        alice
    );
}

function testFullLifecycleTimelineLength() public {

    vm.startPrank(alice);

    application.registerApplication(HASH);

    application.updateApplicationStatus(
        1,
        Application.ApplicationStatus.InterviewScheduled
    );

    application.updateApplicationStatus(
        1,
        Application.ApplicationStatus.InterviewCompleted
    );

    application.updateApplicationHash(
        1,
        keccak256("updated-proof")
    );

    application.updateApplicationStatus(
        1,
        Application.ApplicationStatus.OfferReceived
    );

    assertEq(
        application.getTimelineLength(1),
        5
    );

    vm.stopPrank();
}

function testApplicationExists() public {

    vm.prank(alice);

    application.registerApplication(HASH);

    assertTrue(
        application.applicationExists(1)
    );
}

function testGetApplicationOwner() public {

    vm.prank(alice);

    application.registerApplication(HASH);

    assertEq(
        application.getApplicationOwner(1),
        alice
    );
}

function testGetApplicationHash() public {

    vm.prank(alice);

    application.registerApplication(HASH);

    assertEq(
        application.getApplicationHash(1),
        HASH
    );
}

function testGetApplicationStatus() public {

    vm.prank(alice);

    application.registerApplication(HASH);

    assertEq(
        uint256(
            application.getApplicationStatus(1)
        ),
        uint256(
            Application.ApplicationStatus.Applied
        )
    );
}

function testApplicationCount() public {

    vm.startPrank(alice);

    application.registerApplication(
        keccak256("one")
    );

    application.registerApplication(
        keccak256("two")
    );

    application.registerApplication(
        keccak256("three")
    );

    assertEq(
        application.getApplicationCount(),
        3
    );

    vm.stopPrank();
}

function testGetApplicationByIndex() public {

    vm.startPrank(alice);

    application.registerApplication(
        keccak256("one")
    );

    application.registerApplication(
        keccak256("two")
    );

    assertEq(
        application.getApplicationByIndex(1),
        2
    );

    vm.stopPrank();
}

function testGetApplicationByInvalidIndex() public {

    vm.startPrank(alice);

    application.registerApplication(HASH);

    vm.expectRevert(
        Application.InvalidIndex.selector
    );

    application.getApplicationByIndex(2);

    vm.stopPrank();
}

function testCreatedAndUpdatedTimestamps() public {

    vm.prank(alice);

    application.registerApplication(HASH);

    uint256 created =
        application.getCreatedAt(1);

    uint256 updated =
        application.getUpdatedAt(1);

    assertEq(created, updated);
}

}