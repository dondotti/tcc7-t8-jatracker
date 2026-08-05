// SPDX-License-Identifier: MIT
pragma solidity 0.8.33;

import "forge-std/Script.sol";
import "../src/Identity.sol";

contract DeployIdentity is Script {
    function run() external {
        // Get private key from .env
        uint256 deployerKey = vm.envUint("PRIVATE_KEY");

        vm.startBroadcast(deployerKey);

        Identity identity = new Identity();

        vm.stopBroadcast();

        console.log("Identity deployed at:", address(identity));
    }
}