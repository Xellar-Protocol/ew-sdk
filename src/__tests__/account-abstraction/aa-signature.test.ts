import crypto from 'crypto';

import { prepareHeaders } from '../../utils/aa-signature';

// What the AA service verifies: METHOD:path:sha256(minified body):timestamp, Ed25519 with the app's public key.
function verifies(
  publicKey: crypto.KeyObject,
  method: string,
  url: string,
  body: string,
  headers: { 'X-TIMESTAMP': string; 'X-SIGNATURE': string },
) {
  const bodyHash = crypto.createHash('sha256').update(body).digest('hex');
  const stringToSign = `${method}:${url}:${bodyHash}:${headers['X-TIMESTAMP']}`;
  return crypto.verify(
    null,
    Buffer.from(stringToSign),
    publicKey,
    Buffer.from(headers['X-SIGNATURE'], 'base64'),
  );
}

describe('Account abstraction request signing', () => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
  const appPrivateKey = privateKey
    .export({ type: 'pkcs8', format: 'pem' })
    .toString();

  it('signs a request with the app private key', async () => {
    const headers = await prepareHeaders({
      method: 'post',
      url: '/api/v1/userOp/submit',
      appId: 'app-1',
      appPrivateKey,
      requestBody: JSON.stringify({ userOpId: 'op-1', signature: '0x01' }),
    });

    expect(headers['X-APP-ID']).toBe('app-1');
    expect(
      verifies(
        publicKey,
        'POST',
        '/api/v1/userOp/submit',
        '{"userOpId":"op-1","signature":"0x01"}',
        headers,
      ),
    ).toBe(true);
  });

  it('signs a request without a body over the hash of an empty string', async () => {
    const headers = await prepareHeaders({
      method: 'get',
      url: '/api/v1/userOp/op-1',
      appId: 'app-1',
      appPrivateKey,
      requestBody: '',
    });

    expect(
      verifies(publicKey, 'GET', '/api/v1/userOp/op-1', '', headers),
    ).toBe(true);
  });

  it('refuses to sign without an app private key', async () => {
    await expect(
      prepareHeaders({
        method: 'get',
        url: '/api/v1/userOp/op-1',
        appId: 'app-1',
        appPrivateKey: '',
        requestBody: '',
      }),
    ).rejects.toThrow('appPrivateKey');
  });
});
