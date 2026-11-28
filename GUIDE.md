# Step-by-step guide: make this portfolio yours

You don't need to know how to code. Follow the steps in order. It takes about an hour the first time.

**What you need:**
- A computer (Windows or Mac)
- A free code editor: **[Visual Studio Code](https://code.visualstudio.com)**. Notepad works too, but VS Code is easier.
- Your photos: a portrait, a photo at work, and a head-and-shoulders shot
- Your résumé as a PDF
- Optional: a domain name such as `yourname.com`. The site also works free without one.

---

## Step 1: Download the template

1. On this GitHub page, click the green **Code** button, then **Download ZIP**.
2. Unzip it. On Windows: right-click → *Extract All*.
3. Open the folder. You'll see `index.html`, `content.js` and an `assets` folder.
4. Double-click `index.html`. The sample site opens in your browser. Keep this tab open: after each change, save and refresh the tab to see it.

## Step 2: Open the folder in VS Code

1. Open VS Code, then **File → Open Folder…** and choose the unzipped folder.
2. The files appear on the left. Click a file to edit it. Press **Ctrl+S** (Mac: **Cmd+S**) to save.

## Step 3: Put in your text (`index.html`)

1. Open `index.html`.
2. Press **Ctrl+H** (Mac: **Cmd+Option+F**) to open Find and Replace:
   - Replace `Alex Rivera` with your full name, then click **Replace All**.
   - Replace `ALEX <span>RIVERA</span>` with your name in the same format, for example `JANE <span>DOE</span>`.
   - Replace `Alex` with your first name.
   - Replace `alex@example.com` with your email.
   - Replace `San Francisco` with your city.
3. Press **Ctrl+F** to find each of these sections and rewrite the sample sentences in your own words:
   - `About me`: one memorable sentence about you, then your background.
   - `Experience`: your jobs and degree. Copy a `<div class="role">…</div>` block to add more.
   - `How I think`: one sentence you believe about your work.
   - `What I Build`: your four areas.
   - `How I work`: four principles, each with a real example.
   - `DocuSense`: your flagship project (name, one-line summary, problem, approach, limits, numbers).
   - `PROJECT 02` to `PROJECT 05`: your other projects. Change each `href="#"` to your project's link.
   - `Credentials`: your degree and certificates.
   - `linkedin.com` and `github.com`: put your real profile links.
4. Save, then refresh the browser tab to check.

**Rule:** only write what you can explain in an interview. Every number in the sample is fake. Replace it or delete it.

## Step 4: The interactive parts (`content.js`)

Open `content.js`. Edit only the text inside the quotes `'…'`, and don't delete commas or brackets.

| Setting | What to put |
|---|---|
| `name`, `email` | Your name and email |
| `formEmail` | The email that should receive contact-form messages |
| `timezone`, `tzLabel` | For example `'America/New_York'` with `'ET'`, or `'Asia/Kolkata'` with `'IST'` |
| `marquee` | The three rows of scrolling skill tags |
| `universe` | The Skill universe: 4 groups, each skill written as `['Skill', 'Where you used it.']` |
| `askSuggestions` and `ask` | "Ask my portfolio": the questions it answers and your answers. `k` holds the keywords a visitor might type. Writing `EMAIL` inside an answer shows your email address. |

Save and refresh, then press `/` on the page to try the assistant.

## Step 5: Your photos (`assets` folder)

Replace each file below with your own photo, using **exactly the same file name**. A free converter such as [squoosh.app](https://squoosh.app) can turn any photo into `.webp`.

| File | What it is | Size |
|---|---|---|
| `about.webp` | Main portrait | 960 × 1200 (4:5) |
| `contact.webp` | Photo in the contact card | 960 × 1200 (4:5) |
| `work1.webp`, `work2.webp` | You at work (the second is revealed as visitors scroll) | 880 × 1100 |
| `look.webp` | Feature photo next to your "How I think" line | 800 × 1066 |
| `uni.webp` | Head to chest, square, for the Skill universe | 640 × 640 |
| `cert-1.webp`, `cert-2.webp` | Your degree and certificate (open full size on click) | any |
| `demo/d1.webp` … `d5.webp` | 5 screenshots of your flagship project | 1292 × 660 |
| `resume.pdf` | Your résumé | — |
| `og.jpg` | The preview image shown when your link is shared | 1200 × 630 |

## Step 6: The turning-head video (the "wow" part)

1. Pick a clear, front-facing photo of yourself.
2. In an AI video tool such as Gemini, upload the photo and ask for something like this:
   > *Same person, same clothes and background. They slowly turn their head and shoulders from looking left to looking right. Camera completely still. 5 seconds.*
3. Download the video. Use one **without a watermark**, and don't crop or edit out a watermark from a free plan.
4. Turn the video into frames. This needs Python and ffmpeg once:
   - Install Python from [python.org](https://www.python.org/downloads/). On Windows, tick *Add Python to PATH* during setup.
   - Install ffmpeg from [ffmpeg.org](https://ffmpeg.org/download.html). On Windows you can also run `winget install ffmpeg` in a terminal.
   - In VS Code, open **Terminal → New Terminal** and run:
     ```
     pip install pillow
     python tools/make_frames.py my_video.mp4
     ```
     (Put your video file in the folder first, and use its real name.)
5. Refresh the page and scroll. Your portrait now turns, and it follows the mouse at the top of the page.

## Step 7: Publish it free with Cloudflare Pages

1. Create a free account at [dash.cloudflare.com](https://dash.cloudflare.com).
2. Go to **Workers & Pages → Create → Pages → Drag and drop your files**.
3. Give the project a name, for example `yourname`, then click **Create project**.
4. Drag your whole folder (or a zip of it) onto the upload box, then click **Deploy site**.
5. Your site is live at `https://yourname.pages.dev`.
6. To update it later: open the project → **Create deployment** → upload again.

**Using your own domain:** in the project, open **Custom domains → Set up a custom domain** and enter `yourname.com`. Cloudflare shows you two nameservers. Copy them into your domain registrar (Hostinger, GoDaddy, Namecheap…) under *Nameservers → Change*. Add `www.yourname.com` the same way. It usually goes live within an hour.

*(Another free option: GitHub Pages. Upload the folder to a GitHub repository, then Settings → Pages → Deploy from branch → main.)*

## Step 8: Turn on the contact form

1. Open your **live** site and send yourself a test message through the form.
2. Check your email, **including the Spam folder**, for "Action Required: Activate FormSubmit". Click **ACTIVATE FORM**.
3. If you use both `yourname.com` and `www.yourname.com`, you'll get one email for each. Activate both.
4. Gmail tip: **Settings → Filters → Create a new filter**, From `submissions@formsubmit.co`, then tick **Never send it to Spam**. Now no recruiter message gets lost.

## Step 9: Check before you share

- [ ] Open it on your phone and on a laptop
- [ ] Every link works (LinkedIn, GitHub, projects, résumé)
- [ ] Certificates open when clicked
- [ ] "Ask my portfolio" answers your questions correctly
- [ ] The contact form says "message sent" and the email arrives
- [ ] No sample text left: search `index.html` for `Alex`, `sample` and `Describe`

Then add the link to your LinkedIn profile (the *Website* field and *Featured*) and your résumé.

---

**Stuck?** Most problems are a missing comma or quote in `content.js`. Undo your last change (**Ctrl+Z**), save, and refresh.

Template by **[Sasank Dhulipudi](https://sasankdhulipudi.com)**. MIT License: free to use and change.
