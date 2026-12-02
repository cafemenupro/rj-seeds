# RJ BIO SEEDS – Frontend Website

A responsive React frontend using React 18 via CDN and Babel. No build tools required.

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use VS Code Live Server.
4. Internet is required for the React CDN and Google Fonts.

## Important setup before publishing
1. Open `app.js`.
2. Find:
   `const WA_NUMBER="919999999999";`
3. Replace it with the official WhatsApp number, country code + number, digits only.
   Example format: `919876543210` (do not use this example number).
4. Replace placeholder product artwork with the official product pack images and logos.
5. Confirm product names and company information with RJ BIO SEEDS before publishing.
6. Update the website title, description, phone/contact details and footer.

## What works in this frontend
- Responsive home page and navigation.
- English, Hindi and Marathi interface switching.
- Farmer/customer enquiry form.
- Form prepares a WhatsApp message and opens `wa.me`; the user must press Send.
- Product cards using the product names visible in the supplied reference.
- Rule-based chatbot demo for common questions in English, Hindi and Marathi.

## Frontend-only limitations
- This is not a real AI chatbot and does not contain a verified company knowledge base.
- It does not translate every world language automatically. The UI is provided in English, Hindi and Marathi.
- For a real multilingual AI assistant, connect a secure backend/API and an approved company knowledge base. Never put a private API key in browser JavaScript.
- Registration is not stored in a database; it is sent as a prepared WhatsApp message only after the visitor presses Send.
- No admin dashboard, CRM, OTP verification, analytics or lead database is included.
- Product names are placeholders based on the reference image. Verify exact spellings, pack images and claims before launch.
