import { StateStorage } from '../utils/storage';

export type Config = {
  clientSecret?: string;
  appId: string;
  /** The app's Ed25519 private key (PKCS#8 PEM) that signs account-abstraction requests. Server-side only. */
  appPrivateKey?: string;
  rampableClientSecret?: string;
  env?: 'sandbox' | 'production';
  /** Use this to perform HTTP Signature Authentication (Personal Token) on rampable
   * @see https://docs.rampable.co/authentication#http-signature-authentication-personal-token
   */
  rampable?: {
    clientId: string;
    privateKey: string;
  };
  storage?: StateStorage;
};

export type GenerateAssymetricSignatureParams = {
  body: Record<string, unknown>;
  timeStamp: string;
  method: 'GET' | 'DELETE' | 'POST' | 'PATCH' | 'PUT';
  clientID: string;
  privateKey: string;
};

export interface PrepareAAHeadersParams {
  method: string;
  url: string;
  appId: string;
  appPrivateKey: string;
  requestBody: string;
}

export interface AAHeaders {
  'Content-Type': 'application/json';
  'X-TIMESTAMP': string;
  'X-APP-ID': string;
  'X-SIGNATURE': string;
}
