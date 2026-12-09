---
'@xellar/sdk': major
---

Account abstraction requests are now signed with the app's Ed25519 private key instead of the client secret, which the AA service no longer accepts. Pass the key as `appPrivateKey` (PKCS#8 PEM). These requests can only be made from a server: in a browser or React Native they throw instead of exposing the key. The unsigned `x-referer: xellar-kit` path is removed.
