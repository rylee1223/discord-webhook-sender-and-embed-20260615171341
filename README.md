# Discord Webhook & Embed Sender

A **single‑page web application** that lets you send messages and rich embeds to a Discord channel via a webhook URL.  
The app is built with **plain HTML, CSS, and JavaScript**, follows modern best practices, and works on any device.

## Features

- **Dark‑mode default** with a light‑mode toggle (CSS custom properties)
- Fully **responsive, mobile‑first** layout
- Easy‑to‑use form:
  - Webhook URL, custom username & avatar
  - Plain text message
  - Optional rich embed (title, description, color, images, footer, timestamp, etc.)
- **Smooth CSS transitions** for theme changes, button states, and form interactions
- Real‑time validation and helpful success / error messages
- Vanilla JavaScript – no external libraries
- Clean, semantic HTML5 structure and well‑commented code

## Project Structure

```
/ (root)
│
├─ index.html      – Main page, references styles.css & script.js
├─ styles.css      – Dark‑mode default theme, responsive layout, animations
└─ script.js       – UI logic, payload building, fetch request handling
```

## Setup & Usage

1. **Clone / download** the repository.

   ```bash
   git clone https://github.com/yourname/discord-webhook-sender.git
   cd discord-webhook-sender
   ```

2. **Open `index.html`** in a modern browser (Chrome, Firefox, Edge, Safari).

3. **Enter your Discord webhook URL** (obtainable from Discord channel settings → Integrations → Webhooks).

4. Fill out the message fields you need and click **Send**.

5. A success or error message will appear below the form.

### CORS Note

Discord’s API does **not** allow cross‑origin requests from browsers.  
The fetch request will succeed when:

- The page is served from a **local development server** that proxies the request, **or**
- You use a browser extension / developer setting that disables CORS for testing.

For production use, run a tiny server‑side proxy (Node, Python, etc.) that forwards the POST request to Discord.

## Customisation

- **Theme colors**: modify the CSS custom properties in `:root` (e.g., `--color-primary`).
- **Additional embed fields**: extend the payload building logic in `script.js`.
- **Deploy**: host the three files on any static‑file host (GitHub Pages, Netlify, Vercel, etc.).

## License

This project is released under the **MIT License** – feel free to use, modify, and share.

--- 

*Happy webhook sending!*