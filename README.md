# WhatsApp Integration (AngularJS + Express)

Simple scaffold: AngularJS front-end form that posts to an Express backend which forwards messages to the WhatsApp Business API.

Setup

1. Copy `.env.example` to `.env` and fill `WHATSAPP_TOKEN` and `WHATSAPP_PHONE_NUMBER_ID`.
2. Install dependencies:

```bash
npm install
```

3. Run the server:

```bash
npm start
```

Open `http://localhost:3000` and use the form.

Notes
- This is a minimal example. For production, secure your token and validate inputs.
- The backend uses the Facebook Graph endpoint v16.0; adjust if needed.
