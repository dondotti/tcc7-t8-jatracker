// SPDX-License-Identifier: MIT
pragma solidity ^0.8.33;

import "forge-std/Script.sol";
import "../src/Application.sol";

contract DeployApplication is Script {
    function run() external returns (Application application) {
        uint256 deployerKey = vm.envUint("PRIVATE_KEY");

        address identityAddress =
            0x189219E5ecd4B0AfddbA34BE8c110712CAF2d2cc;

        vm.startBroadcast(deployerKey);

        application = new Application(identityAddress);

        vm.stopBroadcast();

        console.log(
            "Application deployed at:",
            address(application)
        );
    }
}
