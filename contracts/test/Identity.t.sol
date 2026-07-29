// SPDX-License-Identifier: MIT
pragma solidity ^0.8.33;

import {Test} from "forge-std/Test.sol";
import {Identity} from "../src/Identity.sol";

contract IdentityTest is Test {
    Identity identity;

    bytes32 constant RESUME_HASH =
        keccak256("ipfs://resume.json");

    bytes32 constant NEW_RESUME_HASH =
        keccak256("ipfs://resume-v2.json");

    function setUp() public {
        identity = new Identity();
    }

    /*//////////////////////////////////////////////////////////////
                        REGISTRATION
    //////////////////////////////////////////////////////////////*/

    function test_RegisterIdentity() public {
        identity.registerIdentity(RESUME_HASH);

        Identity.IdentityData memory user = identity.getMyIdentity();

        assertEq(user.identityId, 1);
        assertEq(user.wallet, address(this));
        assertEq(user.resumeHash, RESUME_HASH);
        assertEq(
            uint256(user.status),
            uint256(Identity.IdentityStatus.Active)
        );
        assertTrue(user.exists);
    }

    function test_RevertIf_RegisterTwice() public {
        identity.registerIdentity(RESUME_HASH);

        vm.expectRevert(
            Identity.IdentityAlreadyExists.selector
        );

        identity.registerIdentity(RESUME_HASH);
    }

    function test_RevertIf_ResumeHashIsZero() public {
        vm.expectRevert(
            Identity.InvalidResumeHash.selector
        );

        identity.registerIdentity(bytes32(0));
    }

    /*//////////////////////////////////////////////////////////////
                            REVOCATION
    //////////////////////////////////////////////////////////////*/

    function test_RevokeIdentity() public {
        identity.registerIdentity(RESUME_HASH);

        identity.revokeIdentity();

        Identity.IdentityData memory user =
            identity.getMyIdentity();

        assertEq(
            uint256(user.status),
            uint256(Identity.IdentityStatus.Revoked)
        );
    }

    function test_RevertIf_RevokeTwice() public {
        identity.registerIdentity(RESUME_HASH);

        identity.revokeIdentity();

        vm.expectRevert(
            Identity.IdentityAlreadyRevoked.selector
        );

        identity.revokeIdentity();
    }

    function test_RevertIf_RevokeWithoutIdentity() public {
        vm.expectRevert(
            Identity.IdentityDoesNotExist.selector
        );

        identity.revokeIdentity();
    }

    /*//////////////////////////////////////////////////////////////
                        REACTIVATION
    //////////////////////////////////////////////////////////////*/

    function test_ReactivateIdentity() public {
        identity.registerIdentity(RESUME_HASH);

        identity.revokeIdentity();

        identity.reactivateIdentity();

        Identity.IdentityData memory user =
            identity.getMyIdentity();

        assertEq(
            uint256(user.status),
            uint256(Identity.IdentityStatus.Active)
        );
    }

    function test_RevertIf_ReactivateActiveIdentity() public {
        identity.registerIdentity(RESUME_HASH);

        vm.expectRevert(
            Identity.IdentityAlreadyActive.selector
        );

        identity.reactivateIdentity();
    }

    /*//////////////////////////////////////////////////////////////
                        RESUME UPDATE
    //////////////////////////////////////////////////////////////*/

    function test_UpdateResumeHash() public {
        identity.registerIdentity(RESUME_HASH);

        identity.updateResumeHash(
            NEW_RESUME_HASH
        );

        Identity.IdentityData memory user =
            identity.getMyIdentity();

        assertEq(
            user.resumeHash,
            NEW_RESUME_HASH
        );
    }

    function test_RevertIf_UpdateWithZeroHash() public {
        identity.registerIdentity(RESUME_HASH);

        vm.expectRevert(
            Identity.InvalidResumeHash.selector
        );

        identity.updateResumeHash(bytes32(0));
    }

    function test_RevertIf_UpdateAfterRevocation() public {
        identity.registerIdentity(RESUME_HASH);

        identity.revokeIdentity();

        vm.expectRevert(
            Identity.Unauthorized.selector
        );

        identity.updateResumeHash(
            NEW_RESUME_HASH
        );
    }

    /*//////////////////////////////////////////////////////////////
                            GETTERS
    //////////////////////////////////////////////////////////////*/

    function test_IdentityExists() public {
        identity.registerIdentity(RESUME_HASH);

        assertTrue(
            identity.identityExists(address(this))
        );
    }

    function test_GetIdentityStatus() public {
        identity.registerIdentity(RESUME_HASH);

        assertEq(
            uint256(
                identity.getIdentityStatus(
                    address(this)
                )
            ),
            uint256(
                Identity.IdentityStatus.Active
            )
        );
    }

    function test_GetIdentityById() public {
        identity.registerIdentity(RESUME_HASH);

        Identity.IdentityData memory user =
            identity.getIdentityById(1);

        assertEq(user.identityId, 1);
        assertEq(
            user.wallet,
            address(this)
        );
    }
}