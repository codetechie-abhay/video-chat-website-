# 0xA13H4Y Meet — Video Chat Website

A modern **dark glassmorphic multi-user video chat** app built with **Node.js, Express, Socket.IO, and WebRTC** — featuring peer-to-peer HD video calls, screen sharing, local `.webm` recording, Picture-in-Picture self-view, one-click invite links, and live chat.

## Live Demo
- **Live App (Render):** [https://video-chat-website-6npd.onrender.com/](https://video-chat-website-6npd.onrender.com/)

![0xA13H4Y Meet Preview](preview.png)

## Features
- **Modern Dark Glass UI** — responsive Google Meet / Discord-style layout with floating control dock and slide-over chat drawer.
- **Multi-User WebRTC Video Calls** — peer-to-peer video & audio powered by fresh Google public STUN servers.
- **Screen Sharing** — share your tab, window, or entire display live.
- **Local Recording** — record webcam or screen directly as `.webm` (nothing uploaded).
- **Live Room Chat** — Enter-to-send, unread badge, safe built-in XSS escaping (replaced dead `rawgit` script).
- **One-Click Room Invite Links** — copy room URLs instantly from the landing card or top navigation bar.
- **Cloud-Ready** — supports `process.env.PORT`, includes `/healthz` endpoint and `render.yaml`.

## Run Locally
```bash
npm install
npm start
```
Open `http://localhost:3000` in your browser.

## Free Cloud Hosting (Render / Railway)
> **Note:** GitHub Pages only hosts static files and cannot run the Node.js + Socket.IO signaling server (`src/app.js`).

Deploy free on **[Render.com](https://render.com/)**:
1. Create a new **Web Service** and connect `codetechie-abhay/video-chat-website-`.
2. Render auto-detects `render.yaml` (`npm install` → `npm start`, health check `/healthz`).
3. Share the HTTPS URL — WebRTC camera/mic access works over HTTPS automatically!

## Author
Made with ❤️ by **Abhay Nautiyal (`0xA13H4Y`)**
- GitHub: [@codetechie-abhay](https://github.com/codetechie-abhay)
- Portfolio: [0xA13H4Y-Portfolio-Website](https://github.com/codetechie-abhay/0xA13H4Y-Portfolio-Website)

## License
MIT License — see [LICENSE](LICENSE).
