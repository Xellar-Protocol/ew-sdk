import { AAHeaders } from '../types/config';

export async function prepareHeadersReactNative(): Promise<AAHeaders> {
  throw new Error(
    'Account abstraction requests are signed with the app private key and must be made from a server, not a mobile app.',
  );
}
