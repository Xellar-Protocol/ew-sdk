import { CreateRecipientBody } from '../../rampable/recipients/types';
import { XellarError } from '../../utils/error';
import { setupTests } from '../../utils/setup-test';

describe('Rampable Recipients', () => {
  const { sdk, mockAxiosInstance } = setupTests();

  const rampableAccessToken = 'mock-rampable-access-token';
  const authHeaders = { Authorization: `Bearer ${rampableAccessToken}` };

  const mockBank = {
    accountName: 'rebel',
    bankName: 'Test Bank',
    accountNumber: 123456789,
    paymentCode: 'TESTUS33',
    currency: 'IDR',
    country: 'INDONESIA',
    achNumber: '1',
    fedwireNumber: '1',
    ibanNumber: '1',
    accountType: 'Checking',
    _id: 'bank-id',
  };

  const mockRecipient = {
    id: 'recipient-id',
    name: 'rebel',
    email: 'rebel@example.com',
    address: 'Bumi Street 123',
    city: 'Malang',
    postCode: '1234',
    bank: [mockBank],
  };

  const mockError = new Error('Something went wrong');

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('listRecipients', () => {
    const mockList = {
      docs: [mockRecipient],
      totalDocs: 1,
      offset: 0,
      limit: 10,
      totalPages: 1,
      page: 1,
      pagingCounter: 1,
      hasPrevPage: false,
      hasNextPage: false,
      prevPage: null,
      nextPage: null,
    };

    it('should list recipients with query params and access token', async () => {
      mockAxiosInstance.get.mockResolvedValue({ data: { data: mockList } });

      const result = await sdk.rampableRecipients.listRecipients({
        limit: 10,
        sort: '-createdAt',
        search: 'rebel',
        country: 'INDONESIA',
        currency: 'IDR',
        rampableAccessToken,
      });

      expect(result).toEqual(mockList);
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/recipient', {
        params: {
          limit: 10,
          sort: '-createdAt',
          search: 'rebel',
          country: 'INDONESIA',
          currency: 'IDR',
        },
        headers: authHeaders,
      });
    });

    it('should not send the access token as a query param', async () => {
      mockAxiosInstance.get.mockResolvedValue({ data: { data: mockList } });

      await sdk.rampableRecipients.listRecipients({ rampableAccessToken });

      const [, config] = mockAxiosInstance.get.mock.calls[0];
      expect(config.params).toEqual({});
    });

    it('should work without arguments and omit the Authorization header', async () => {
      mockAxiosInstance.get.mockResolvedValue({ data: { data: mockList } });

      const result = await sdk.rampableRecipients.listRecipients();

      expect(result).toEqual(mockList);
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/recipient', {
        params: {},
        headers: {},
      });
    });

    it('should throw XellarError on failed request', async () => {
      mockAxiosInstance.get.mockRejectedValue(mockError);

      const promise = sdk.rampableRecipients.listRecipients({
        rampableAccessToken,
      });

      await expect(promise).rejects.toThrow(XellarError);
      await expect(promise).rejects.toThrow('Something went wrong');
    });
  });

  describe('createRecipient', () => {
    const body: CreateRecipientBody = {
      name: 'rebel',
      email: 'rebel@example.com',
      address: 'Bumi Street 123',
      city: 'Malang',
      postCode: '1234',
      recipientType: 'Individual',
      bank: {
        accountName: 'rebel',
        currency: 'IDR',
        country: 'INDONESIA',
      },
    };

    it('should create a recipient and send the access token only as a header', async () => {
      mockAxiosInstance.post.mockResolvedValue({
        data: { data: mockRecipient },
      });

      const result = await sdk.rampableRecipients.createRecipient({
        ...body,
        rampableAccessToken,
      });

      expect(result).toEqual(mockRecipient);
      expect(mockAxiosInstance.post).toHaveBeenCalledWith('/recipient', body, {
        headers: authHeaders,
      });
    });

    it('should omit the Authorization header when no access token is given', async () => {
      mockAxiosInstance.post.mockResolvedValue({
        data: { data: mockRecipient },
      });

      await sdk.rampableRecipients.createRecipient(body);

      expect(mockAxiosInstance.post).toHaveBeenCalledWith('/recipient', body, {
        headers: {},
      });
    });

    it('should throw XellarError on failed request', async () => {
      mockAxiosInstance.post.mockRejectedValue(mockError);

      const promise = sdk.rampableRecipients.createRecipient({
        ...body,
        rampableAccessToken,
      });

      await expect(promise).rejects.toThrow(XellarError);
      await expect(promise).rejects.toThrow('Something went wrong');
    });
  });

  describe('updateRecipient', () => {
    it('should update a recipient with PATCH and the access token', async () => {
      const updated = { ...mockRecipient, name: 'Jane Doe' };
      mockAxiosInstance.patch.mockResolvedValue({ data: { data: updated } });

      const result = await sdk.rampableRecipients.updateRecipient({
        recipientId: 'recipient-id',
        body: { name: 'Jane Doe' },
        rampableAccessToken,
      });

      expect(result).toEqual(updated);
      expect(mockAxiosInstance.patch).toHaveBeenCalledWith(
        '/recipient/recipient-id',
        { name: 'Jane Doe' },
        { headers: authHeaders },
      );
    });

    it('should omit the Authorization header when no access token is given', async () => {
      mockAxiosInstance.patch.mockResolvedValue({
        data: { data: mockRecipient },
      });

      await sdk.rampableRecipients.updateRecipient({
        recipientId: 'recipient-id',
        body: { city: 'Boston' },
      });

      expect(mockAxiosInstance.patch).toHaveBeenCalledWith(
        '/recipient/recipient-id',
        { city: 'Boston' },
        { headers: {} },
      );
    });

    it('should throw XellarError on failed request', async () => {
      mockAxiosInstance.patch.mockRejectedValue(mockError);

      const promise = sdk.rampableRecipients.updateRecipient({
        recipientId: 'recipient-id',
        body: { name: 'Jane Doe' },
        rampableAccessToken,
      });

      await expect(promise).rejects.toThrow(XellarError);
      await expect(promise).rejects.toThrow('Something went wrong');
    });
  });

  describe('deleteRecipient', () => {
    it('should delete a recipient with DELETE and the access token', async () => {
      mockAxiosInstance.delete.mockResolvedValue({
        data: { data: mockRecipient },
      });

      const result = await sdk.rampableRecipients.deleteRecipient({
        recipientId: 'recipient-id',
        rampableAccessToken,
      });

      expect(result).toEqual(mockRecipient);
      expect(mockAxiosInstance.delete).toHaveBeenCalledWith(
        '/recipient/recipient-id',
        { headers: authHeaders },
      );
    });

    it('should omit the Authorization header when no access token is given', async () => {
      mockAxiosInstance.delete.mockResolvedValue({
        data: { data: mockRecipient },
      });

      await sdk.rampableRecipients.deleteRecipient({
        recipientId: 'recipient-id',
      });

      expect(mockAxiosInstance.delete).toHaveBeenCalledWith(
        '/recipient/recipient-id',
        { headers: {} },
      );
    });

    it('should throw XellarError on failed request', async () => {
      mockAxiosInstance.delete.mockRejectedValue(mockError);

      const promise = sdk.rampableRecipients.deleteRecipient({
        recipientId: 'recipient-id',
        rampableAccessToken,
      });

      await expect(promise).rejects.toThrow(XellarError);
      await expect(promise).rejects.toThrow('Something went wrong');
    });
  });
});
