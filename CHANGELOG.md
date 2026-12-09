# @xellar/sdk

## 5.0.0

### Major Changes

- [#66](https://github.com/Xellar-Protocol/ew-sdk/pull/66) [`cfc3219`](https://github.com/Xellar-Protocol/ew-sdk/commit/cfc3219aca6a8dee80ff52dd2f8dcab5413973e1) Thanks [@yoms07](https://github.com/yoms07)! - Account abstraction requests are now signed with the app's Ed25519 private key instead of the client secret, which the AA service no longer accepts. Pass the key as `appPrivateKey` (PKCS#8 PEM). These requests can only be made from a server: in a browser or React Native they throw instead of exposing the key. The unsigned `x-referer: xellar-kit` path is removed.

## 4.9.0

### Minor Changes

- [`7e2c36e`](https://github.com/Xellar-Protocol/ew-sdk/commit/7e2c36e1c47448169b60f51cd640cc282d5ba967) Thanks [@iyansr](https://github.com/iyansr)! - feat: add custody authentication register endpoint and tests

## 4.8.0

### Minor Changes

- [#63](https://github.com/Xellar-Protocol/ew-sdk/pull/63) [`3b258b1`](https://github.com/Xellar-Protocol/ew-sdk/commit/3b258b130325172f5ca909f5b0650f68604799c2) Thanks [@yoms07](https://github.com/yoms07)! - add get user op by id

### Patch Changes

- [#63](https://github.com/Xellar-Protocol/ew-sdk/pull/63) [`3b258b1`](https://github.com/Xellar-Protocol/ew-sdk/commit/3b258b130325172f5ca909f5b0650f68604799c2) Thanks [@yoms07](https://github.com/yoms07)! - fix missing sign authorization

## 4.7.0

### Minor Changes

- [#61](https://github.com/Xellar-Protocol/ew-sdk/pull/61) [`8d902d7`](https://github.com/Xellar-Protocol/ew-sdk/commit/8d902d7e89055bdd74feba220ed89db74b9c5c50) Thanks [@yoms07](https://github.com/yoms07)! - Add authorization list on send transaction

## 4.6.1

### Patch Changes

- [`ed7592d`](https://github.com/Xellar-Protocol/ew-sdk/commit/ed7592da65dc04a9d2ef8a62d540f1105e1c9db6) Thanks [@iyansr](https://github.com/iyansr)! - Make Only Chain ID Required

## 4.6.0

### Minor Changes

- [`d5f10ef`](https://github.com/Xellar-Protocol/ew-sdk/commit/d5f10ef0f6a79111f11185f4dc133df6a6ec795e) Thanks [@iyansr](https://github.com/iyansr)! - Add Sign Authorization

- [#58](https://github.com/Xellar-Protocol/ew-sdk/pull/58) [`0d36c30`](https://github.com/Xellar-Protocol/ew-sdk/commit/0d36c309023ff17295f0f1c13e5f6cadb9a45115) Thanks [@yoms07](https://github.com/yoms07)! - add get user op by id

## 4.5.2

### Patch Changes

- [`4d147ad`](https://github.com/Xellar-Protocol/ew-sdk/commit/4d147ad2dfadf606d3e1a05b83dcada1cf630f37) Thanks [@iyansr](https://github.com/iyansr)! - Expose Xellar Error Class

- [`442826b`](https://github.com/Xellar-Protocol/ew-sdk/commit/442826b67598ef974de970c8de1ea2f250e7b527) Thanks [@iyansr](https://github.com/iyansr)! - Add Get Address Endpoint

- [`179bf4a`](https://github.com/Xellar-Protocol/ew-sdk/commit/179bf4acf5db8477e6fa101509b4f1ea3c909b82) Thanks [@iyansr](https://github.com/iyansr)! - Fix Type Error

## 4.5.1

### Patch Changes

- [`689aa3d`](https://github.com/Xellar-Protocol/ew-sdk/commit/689aa3d75357db21c1437c15cbc9fad0e091726c) Thanks [@iyansr](https://github.com/iyansr)! - Adjust AA Config

## 4.5.0

### Minor Changes

- [#54](https://github.com/Xellar-Protocol/ew-sdk/pull/54) [`30fdf0f`](https://github.com/Xellar-Protocol/ew-sdk/commit/30fdf0f9685626677397cb6783ffcd12ecac6558) Thanks [@yoms07](https://github.com/yoms07)! - Add check balance functionality for AA

### Patch Changes

- [#54](https://github.com/Xellar-Protocol/ew-sdk/pull/54) [`30fdf0f`](https://github.com/Xellar-Protocol/ew-sdk/commit/30fdf0f9685626677397cb6783ffcd12ecac6558) Thanks [@yoms07](https://github.com/yoms07)! - fix aa sdk example

## 4.4.0

### Minor Changes

- [#52](https://github.com/Xellar-Protocol/ew-sdk/pull/52) [`e1f33ae`](https://github.com/Xellar-Protocol/ew-sdk/commit/e1f33aef3e6042d55ba935fa85b3b52190168b3c) Thanks [@yoms07](https://github.com/yoms07)! - add signHash in embedded wallet operation

## 4.3.4

### Patch Changes

- [`ff01c2f`](https://github.com/Xellar-Protocol/ew-sdk/commit/ff01c2fde2a77d58ee9440ecdef6768d0e4c92b2) Thanks [@iyansr](https://github.com/iyansr)! - Fix

## 4.3.3

### Patch Changes

- [`56a96a3`](https://github.com/Xellar-Protocol/ew-sdk/commit/56a96a392825f9a81d0188896ac5d10280324ab2) Thanks [@iyansr](https://github.com/iyansr)! - Fix AA Signature for browser

## 4.3.2

### Patch Changes

- [`81baf76`](https://github.com/Xellar-Protocol/ew-sdk/commit/81baf764a41ca585d6cbdb5546f51a480f63745f) Thanks [@iyansr](https://github.com/iyansr)! - Fix AA Instance

- [`aa2270f`](https://github.com/Xellar-Protocol/ew-sdk/commit/aa2270f5218afbf5f9e081ec69b7112472a705e5) Thanks [@iyansr](https://github.com/iyansr)! - Fix Signature AA

## 4.3.1

### Patch Changes

- [`37dd1fa`](https://github.com/Xellar-Protocol/ew-sdk/commit/37dd1fa68735c2ef50d91727d03d1a35da546ff7) Thanks [@iyansr](https://github.com/iyansr)! - Expose AA Interface

## 4.3.0

### Minor Changes

- [`3ce954a`](https://github.com/Xellar-Protocol/ew-sdk/commit/3ce954a437685673cf6749a68aae845a6dec7920) Thanks [@iyansr](https://github.com/iyansr)! - Add Account Abstraction

### Patch Changes

- [`7a15483`](https://github.com/Xellar-Protocol/ew-sdk/commit/7a15483d08de6a6a312432e3d41b0be25a9bcc82) Thanks [@iyansr](https://github.com/iyansr)! - Make Client Secret Optional

## 4.2.14

### Patch Changes

- [`05532f4`](https://github.com/Xellar-Protocol/ew-sdk/commit/05532f4b52a5493e8d485e6d3c637f58d613af4a) Thanks [@iyansr](https://github.com/iyansr)! - Fix Missing Chain

## 4.2.13

### Patch Changes

- [`d25216e`](https://github.com/Xellar-Protocol/ew-sdk/commit/d25216e44b39ba275a5a4ccc2cd3d4d38fce90f3) Thanks [@iyansr](https://github.com/iyansr)! - Add JuChain

## 4.2.12

### Patch Changes

- [`02cecae`](https://github.com/Xellar-Protocol/ew-sdk/commit/02cecae9d57918ea0710fb15d15c6c21b10313d4) Thanks [@iyansr](https://github.com/iyansr)! - Add Story Chain

## 4.2.11

### Patch Changes

- [`a0599fe`](https://github.com/Xellar-Protocol/ew-sdk/commit/a0599fe47df3bf05a80bb5592577800e1dd41473) Thanks [@iyansr](https://github.com/iyansr)! - Fix RefreshToken use AppId

## 4.2.10

### Patch Changes

- [`818aad9`](https://github.com/Xellar-Protocol/ew-sdk/commit/818aad9ff0455c3ef651b5c1734d5f969793ca6b) Thanks [@iyansr](https://github.com/iyansr)! - Add Chain Id Enum

## 4.2.9

### Patch Changes

- [`b55e977`](https://github.com/Xellar-Protocol/ew-sdk/commit/b55e9777612cce154fdf06a057d248ddcd6c950f) Thanks [@iyansr](https://github.com/iyansr)! - Add Manta Network

## 4.2.8

### Patch Changes

- [`6710666`](https://github.com/Xellar-Protocol/ew-sdk/commit/67106665663be4a121416c07645bb2fac899148f) Thanks [@iyansr](https://github.com/iyansr)! - Change Enum to Object

- [`9f9d0f4`](https://github.com/Xellar-Protocol/ew-sdk/commit/9f9d0f4c04321ce42f89c7d2a793765e18c365d8) Thanks [@iyansr](https://github.com/iyansr)! - Fix build that cause aggresive tree shaking on enum

## 4.2.7

### Patch Changes

- [`7517aeb`](https://github.com/Xellar-Protocol/ew-sdk/commit/7517aeb6db07df329a457bbb7cc0df4af167a0b3) Thanks [@iyansr](https://github.com/iyansr)! - Fix Network not shown

## 4.2.6

### Patch Changes

- [`af9ef98`](https://github.com/Xellar-Protocol/ew-sdk/commit/af9ef9861565f8d86b365d4601b102666ecfe549) Thanks [@iyansr](https://github.com/iyansr)! - Fix OTP Request

## 4.2.5

### Patch Changes

- [`67dabe1`](https://github.com/Xellar-Protocol/ew-sdk/commit/67dabe1f6ca0b0b26ad9b326404ed06fda15ba8d) Thanks [@iyansr](https://github.com/iyansr)! - Fix wrong enpoint

## 4.2.4

### Patch Changes

- [`0ca4575`](https://github.com/Xellar-Protocol/ew-sdk/commit/0ca457529b01e8ddaa0974d1432df2d8ca4bd76f) Thanks [@iyansr](https://github.com/iyansr)! - Fix Google Login

## 4.2.3

### Patch Changes

- [`a31105b`](https://github.com/Xellar-Protocol/ew-sdk/commit/a31105be1d1d1a581827c4c23297073fecc60905) Thanks [@iyansr](https://github.com/iyansr)! - Add Skale Mainnet

## 4.2.2

### Patch Changes

- [`8943635`](https://github.com/Xellar-Protocol/ew-sdk/commit/8943635313e5cde31c1709d13ab5ec7287801352) Thanks [@iyansr](https://github.com/iyansr)! - add testnet

## 4.2.1

### Patch Changes

- [`aa04fb7`](https://github.com/Xellar-Protocol/ew-sdk/commit/aa04fb77431732f6f967df72f29782a84bca62d2) Thanks [@iyansr](https://github.com/iyansr)! - Fix Type

## 4.2.0

### Minor Changes

- [`2c1d63a`](https://github.com/Xellar-Protocol/ew-sdk/commit/2c1d63a53f684139d3a07721d7c031fc55c0bfe9) Thanks [@iyansr](https://github.com/iyansr)! - Fix username register function failed with rampable object

## 4.1.0

### Minor Changes

- [`6d81a28`](https://github.com/Xellar-Protocol/ew-sdk/commit/6d81a28e5fa671fca90b6cf8c188a00a9eba66ee) Thanks [@iyansr](https://github.com/iyansr)! - Fix missing function

## 4.0.0

### Major Changes

- [`a934d7d`](https://github.com/Xellar-Protocol/ew-sdk/commit/a934d7da690f66c18f00aafa5aabbcb9dd59f5b7) Thanks [@iyansr](https://github.com/iyansr)! - Revamp all Operations

## 3.7.0

### Minor Changes

- [`3f7451d`](https://github.com/Xellar-Protocol/ew-sdk/commit/3f7451da04a6ebcfb76f17b06c0949568833b428) Thanks [@iyansr](https://github.com/iyansr)! - Add get addresses, get transaction detail

## 3.6.5

### Patch Changes

- [`1782579`](https://github.com/Xellar-Protocol/ew-sdk/commit/1782579a125714813cae7b64ef95c5d90d0b2fa7) Thanks [@iyansr](https://github.com/iyansr)! - Fix Encoding RN

## 3.6.4

### Patch Changes

- [`5bc7b8b`](https://github.com/Xellar-Protocol/ew-sdk/commit/5bc7b8b39b3d4aba481565ccd1fac4eee82c4618) Thanks [@iyansr](https://github.com/iyansr)! - Fix Encoding

## 3.6.3

### Patch Changes

- [`ee5861a`](https://github.com/Xellar-Protocol/ew-sdk/commit/ee5861a028a0146e2f27fd08315a23e582ef8a4d) Thanks [@iyansr](https://github.com/iyansr)! - Fix RN

## 3.6.2

### Patch Changes

- [`13fbc61`](https://github.com/Xellar-Protocol/ew-sdk/commit/13fbc618668fd7e1e01137f0d941f504439c4454) Thanks [@iyansr](https://github.com/iyansr)! - Fix Import

## 3.6.1

### Patch Changes

- [`efaef56`](https://github.com/Xellar-Protocol/ew-sdk/commit/efaef56bc15c60cae3bb71dd1051de2b6ad5712f) Thanks [@iyansr](https://github.com/iyansr)! - Fix RN Import

## 3.6.0

### Minor Changes

- [`5cba230`](https://github.com/Xellar-Protocol/ew-sdk/commit/5cba23099bf90b062e3b2ef418d182f29d90a1e5) Thanks [@iyansr](https://github.com/iyansr)! - Fix Support for React Native

## 3.5.0

### Minor Changes

- [`180879e`](https://github.com/Xellar-Protocol/ew-sdk/commit/180879e1b61603ec29ce6ac0c752dacb545981dc) Thanks [@iyansr](https://github.com/iyansr)! - Add support for react native

## 3.4.2

### Patch Changes

- [`0da1cc2`](https://github.com/Xellar-Protocol/ew-sdk/commit/0da1cc2b5fda54507f145b2b88ef6aeb0689d773) Thanks [@iyansr](https://github.com/iyansr)! - Expose more types

## 3.4.1

### Patch Changes

- [`3741aed`](https://github.com/Xellar-Protocol/ew-sdk/commit/3741aed7028a7e9833f9c5ebcbd9c796b798f29a) Thanks [@iyansr](https://github.com/iyansr)! - Add page in bank reference

## 3.4.0

### Minor Changes

- [`d5fd8d4`](https://github.com/Xellar-Protocol/ew-sdk/commit/d5fd8d45843c8ae38ac8b4a8d5e5cbf11faa5d29) Thanks [@iyansr](https://github.com/iyansr)! - - Expose types for rampable recipients, references, network, payment methods, etc.
  - Remove unused options from username login.

## 3.3.0

### Minor Changes

- [`bc30c7d`](https://github.com/Xellar-Protocol/ew-sdk/commit/bc30c7db7c3e10acba004c09973910630e193b69) Thanks [@iyansr](https://github.com/iyansr)! - Add rampable Personal Token

## 3.2.1

### Patch Changes

- [`70a6bf2`](https://github.com/Xellar-Protocol/ew-sdk/commit/70a6bf2112cfc8c5e2ae4084c43667e9f5318160) Thanks [@iyansr](https://github.com/iyansr)! - Fix username register flow

## 3.2.0

### Minor Changes

- [`20545a3`](https://github.com/Xellar-Protocol/ew-sdk/commit/20545a350807e1d4b15ad2625700c55745a6502f) Thanks [@iyansr](https://github.com/iyansr)! - Fix rampable

## 3.1.2

### Patch Changes

- [`397d986`](https://github.com/Xellar-Protocol/ew-sdk/commit/397d986f9ac6591b663e351c6339f38dad218914) Thanks [@iyansr](https://github.com/iyansr)! - fix rampable endpoint

## 3.1.1

### Patch Changes

- [`4c54a3c`](https://github.com/Xellar-Protocol/ew-sdk/commit/4c54a3c814959a24f373252000e8a6043b12a72c) Thanks [@iyansr](https://github.com/iyansr)! - Fix refresh token not working

## 3.1.0

### Minor Changes

- [`dd21c12`](https://github.com/Xellar-Protocol/ew-sdk/commit/dd21c12c48af84dbe8e80bfaa0d51dd19331a568) Thanks [@iyansr](https://github.com/iyansr)! - Fix Wallet Token Not Set when creating / recover wallet

## 3.0.0

### Major Changes

- [#7](https://github.com/Xellar-Protocol/ew-sdk/pull/7) [`5b87618`](https://github.com/Xellar-Protocol/ew-sdk/commit/5b87618a5a545f3beb054c9d16acfd8ffa8798eb) Thanks [@iyansr](https://github.com/iyansr)! - Add On / Off Ramps Functionality

## 2.0.0

### Major Changes

- [#8](https://github.com/Xellar-Protocol/ew-sdk/pull/8) [`6a4f863`](https://github.com/Xellar-Protocol/ew-sdk/commit/6a4f8631dde3fc1e01e9acbd6752bf4263b3cee4) Thanks [@iyansr](https://github.com/iyansr)! - Add On / Off Ramps Functionality

## 1.1.1

### Patch Changes

- [#4](https://github.com/Xellar-Protocol/ew-sdk/pull/4) [`60605c5`](https://github.com/Xellar-Protocol/ew-sdk/commit/60605c55e6e5cb58f6ea31f41f48f4a0123aa6fd) Thanks [@iyansr](https://github.com/iyansr)! - Add Check Balance Batch

## 1.1.0

### Minor Changes

- [`aa5ba88`](https://github.com/Xellar-Protocol/ew-sdk/commit/aa5ba88347d8e77aa10c6b56f02752b7a3ef07e7) Thanks [@iyansr](https://github.com/iyansr)! - Fix NPM

## 1.0.0

### Major Changes

- [`9e3ef0b`](https://github.com/Xellar-Protocol/ew-sdk/commit/9e3ef0be1b3ec1d86b7a33d8c3c5a35f27dbdc02) Thanks [@iyansr](https://github.com/iyansr)! - First Release
