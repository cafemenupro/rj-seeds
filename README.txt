# RJ BIO SEEDS – Frontend Website

A responsive React frontend using React 18 via CDN and Babel, with a small Node.js backend for the OpenAI assistant.

## Run locally
1. Install Node.js 18 or newer.
2. Copy `.env.example` to `.env` and add a newly generated OpenAI API key to `OPENAI_API_KEY`.
3. Run `npm start` in this folder and open `http://localhost:3000`.
4. Internet is required for the OpenAI API, React CDN and Google Fonts.

The chatbot API key is read by the backend and is never sent to the browser. Do not publish or share the `.env` file. Opening `index.html` with Live Server will not run the AI API. If an API key has been shared in chat or exposed publicly, revoke it and use a newly generated key.

## Deploy to Vercel
1. Import the GitHub repository into Vercel with this project folder as the project root.
2. Keep the framework preset as Other and leave the build command empty; Vercel serves the static site and deploys `api/chat.js` as the chat function.
3. Optionally add `OPENAI_API_KEY` and `OPENAI_MODEL` in the Vercel project's Environment Variables, then redeploy. Without an API key, the assistant uses its built-in local replies.
4. Do not add `.env` to the deployment or commit it to Git.

## Important setup before publishing
1. Confirm the WhatsApp number currently configured in `app.js` before publishing.
2. The Products section uses the supplied pouch artwork in the `Mokups` folder; verify product names and pack sizes with RJ BIO SEEDS before publishing.
3. Verify company information with RJ BIO SEEDS.
4. Update the website title, description, phone/contact details and footer.

## What works in this frontend
- Responsive home page and navigation.
- The hero video keeps its full 16:9 frame on desktop, tablet and mobile.
- English, Hindi and Marathi interface switching.
- Farmer/customer enquiry form.
- Form prepares a WhatsApp message and opens `wa.me`; the user must press Send.
- Responsive product cards and detail views using the supplied pouch images, names, and filename pack sizes.
- OpenAI-powered conversational assistant for farmers and customers in English, Hindi and Marathi.
- Assistant instructions limit it to the company facts in `knowledge-base.json`; it is told not to invent product details, prices, availability or agronomy claims.
- Add verified product specifications, prices, availability and dealer information to `knowledge-base.json` when they are ready.

## Assistant setup and limitations
- The assistant works without an API key using local replies for greetings, the provisional product list, and questions whose answers are not yet in the knowledge base. These replies do not invent product specifications or farming advice.
- For generative AI replies, add a valid OpenAI API key to `.env` as shown in `.env.example`; internet access is required.
- The chat endpoint limits requests to 15 per minute per visitor IP to help prevent accidental API overuse.
- The UI supports English, Hindi and Marathi; the model may understand other languages, but those are not guaranteed.
- Product labels in `knowledge-base.json` are provisional. Confirm details with RJ BIO SEEDS before adding them as verified facts.
- Registration is not stored in a database; it is sent as a prepared WhatsApp message only after the visitor presses Send.
- Chat conversations are not stored by this backend. No admin dashboard, CRM, OTP verification, analytics or lead database is included.
