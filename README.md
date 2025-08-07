# 📨 Simple landing with email sending (Manifest + Resend)

A tiny fullstack contact form built with [Manifest](https://manifest.build) and [Resend](https://resend.com). The frontend is in [React](https://react.dev/)

## 🚀 How to run

1. Open two terminals:

   - Frontend:
     ```bash
     cd ui && npm install && npm run dev
     ```
   - Backend:
     ```bash
     cd server && npm install && node .
     ```

2. Create a `.env` file in the `server/` folder with your Resend API key:

   ```env
   RESEND_API_KEY=re_...
   ```

## 🚢 Deployment

You can deploy the frontend (in ui/) on Vercel, Netlify or any static hosting.

For the backend (in server/), you can use:

- Digital Ocean
- Render
- Fly.io

Just make sure to:

Add the `RESEND_API_KEY` as an environment variable

Check out Manifest [deployment guides](https://manifest.build/integrations) with different hosting providers.
