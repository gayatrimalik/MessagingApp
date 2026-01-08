const request = require('supertest');
const axios = require('axios');
jest.mock('axios');

// Load app after mocking axios so axios calls are intercepted
const app = require('../server');

describe('POST /api/send', () => {
  afterEach(() => {
    jest.resetAllMocks();
    delete process.env.WHATSAPP_TOKEN;
    delete process.env.WHATSAPP_PHONE_NUMBER_ID;
  });

  test('returns 400 when missing fields', async () => {
    const res = await request(app).post('/api/send').send({});
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error', 'missing to or message');
  });

  test('returns 500 when server not configured', async () => {
    // ensure env not set
    delete process.env.WHATSAPP_TOKEN;
    delete process.env.WHATSAPP_PHONE_NUMBER_ID;

    const res = await request(app).post('/api/send').send({ to: '123', message: 'hi' });
    expect(res.status).toBe(500);
    expect(res.body).toHaveProperty('error', 'server not configured');
  });

  test('sends message when configured and axios succeeds', async () => {
    process.env.WHATSAPP_TOKEN = 'fake-token';
    process.env.WHATSAPP_PHONE_NUMBER_ID = '98765';

    axios.post.mockResolvedValue({ data: { messages: [{ id: 'msg_1' }] } });

    const res = await request(app)
      .post('/api/send')
      .send({ to: '15551234567', message: 'hello' })
      .expect(200);

    expect(res.body).toHaveProperty('ok', true);
    expect(res.body.data).toHaveProperty('messages');
    expect(axios.post).toHaveBeenCalled();
  });

  test('returns 500 when axios fails', async () => {
    process.env.WHATSAPP_TOKEN = 'fake-token';
    process.env.WHATSAPP_PHONE_NUMBER_ID = '98765';

    axios.post.mockRejectedValue(new Error('network error'));

    const res = await request(app)
      .post('/api/send')
      .send({ to: '15551234567', message: 'hello' });

    expect(res.status).toBe(500);
    expect(res.body).toHaveProperty('error', 'failed to send');
  });
});
