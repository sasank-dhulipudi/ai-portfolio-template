# AI Portfolio Template

A one-page portfolio for AI, ML and data people: a hero portrait that turns as you scroll and follows the cursor, a "Skill universe" graph, an "Ask my portfolio" assistant that answers only from your own content, a project walkthrough, a credentials viewer and a working contact form.

Live example: **[sasankdhulipudi.com](https://sasankdhulipudi.com)**

No frameworks and no build step: plain HTML, CSS and JavaScript. It's free to host.

> **New to this? Follow [GUIDE.md](GUIDE.md)**, a complete step-by-step walkthrough for beginners. The summary below is for people who've done this before.

---

## 1. Put in your own content (about 30 minutes)

| What | Where |
|---|---|
| Name, headline, About, experience, projects, credentials, contact links | `index.html`: search for **Alex Rivera** and replace each sample line |
| Email, contact-form address, time zone, skill tags, Skill universe, "Ask my portfolio" answers | `content.js` |
| Photos | `assets/` (keep the same file names, see below) |
| Résumé | replace `assets/resume.pdf` |
| Link preview image (1200×630) | replace `assets/og.jpg` |

**Photos to replace in `assets/`:**
- `about.webp`: portrait, 4:5 (960×1200)
- `contact.webp`: portrait, 4:5 (960×1200)
- `work1.webp` and `work2.webp`: you at work, 4:5 (880×1100). The second one is revealed as visitors scroll.
- `look.webp`: a feature photo, 3:4 (800×1066)
- `uni.webp`: square head-and-shoulders crop for the Skill universe (640×640)
- `cert-1.webp` and `cert-2.webp`: your certificates, which open full size when clicked
- `demo/d1.webp` to `demo/d5.webp`: screenshots of your flagship project (1292×660)

Only claim what you can defend in an interview. Every number in the sample is a placeholder.

## 2. Make your turning-head hero

1. Ask an AI video tool (for example Gemini) for a short clip of yourself turning, made from one of your photos. A prompt like this works: *"Same person, same clothes and background. They slowly turn their head and shoulders from looking left to looking right, camera still, 5 seconds."*
2. Put the video in this folder and run:
   ```
   python tools/make_frames.py my_video.mp4
   ```
   This needs `ffmpeg` and `pip install pillow`. It replaces the sample point-cloud frames in `assets/turn/` and `assets/turn-m/`.
3. Use a clip without a watermark. Don't crop or edit out a watermark from a tool's free plan.

## 3. Turn on the contact form

The form uses [FormSubmit](https://formsubmit.co), which is free and needs no account.
1. Set `formEmail` in `content.js` to your address.
2. Publish the site and send yourself a test message from the live page.
3. FormSubmit emails you an **Activate Form** link. Check your Spam folder too, then click it. Do this once for each domain (`yourname.com` and `www.yourname.com`).
4. In Gmail, add a filter: from `submissions@formsubmit.co` → **Never send it to Spam**.

Until it's activated, visitors see a "couldn't be sent" note with your email address.

## 4. Publish for free

**Cloudflare Pages** (recommended):
1. Go to dash.cloudflare.com, then Workers & Pages → Create → Pages → *Drag and drop your files*.
2. Upload this folder (or a zip of it) and deploy. You get `yourname.pages.dev`.
3. To use your own domain: Custom domains → add `yourname.com`, and follow the steps to point your domain's nameservers to Cloudflare.

**GitHub Pages:** push this folder to a repository, then Settings → Pages → *Deploy from branch*.

## 5. Check it before you share

- Open it on a phone and a laptop. The cursor effects need a mouse.
- Press `/` to open "Ask my portfolio" and try your own questions.
- Send yourself a message through the form.

---

Template by **Sasank Dhulipudi**, [sasankdhulipudi.com](https://sasankdhulipudi.com), released under the MIT License. You're free to use it, change it and publish it. Keeping the small footer credit is appreciated, but optional.
