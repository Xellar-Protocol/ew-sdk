import crypto from 'crypto';

import { PrepareAAHeadersParams } from '../types/config';

/**
 * Minifies a JSON string by removing unnecessary spaces.
 */
function minifiedJSON(inputJSON: string) {
  if (!inputJSON) {
    return '';
  }
  try {
    const parsed = JSON.parse(inputJSON);
    return JSON.stringify(parsed); // Minified JSON
  } catch (error) {
    throw new Error(`Invalid JSON input: ${(error as Error).message}`);
  }
}

function hashMinifiedJSON(inputJSON: string) {
  return crypto
    .createHash('sha256')
    .update(minifiedJSON(inputJSON))
    .digest('hex');
}

export async function prepareHeaders({
  method,
  url,
  appId,
  appPrivateKey,
  requestBody,
}: PrepareAAHeadersParams) {
  if (typeof window !== 'undefined') {
    throw new Error(
      'Account abstraction requests are signed with the app private key and must be made from a server, not a browser.',
    );
  }
  if (!appPrivateKey) {
    throw new Error(
      'appPrivateKey is required for account abstraction requests.',
    );
  }

  const timestamp = new Date().toISOString();
  const stringToSign = `${method.toUpperCase()}:${url}:${hashMinifiedJSON(requestBody)}:${timestamp}`;
  const signature = crypto
    .sign(null, Buffer.from(stringToSign), appPrivateKey)
    .toString('base64');

  return {
    'Content-Type': 'application/json',
    'X-TIMESTAMP': timestamp,
    'X-APP-ID': appId,
    'X-SIGNATURE': signature,
  };
}
