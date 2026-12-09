# Personal website template

A ready-made personal website you can put on your LinkedIn profile in about 15 minutes.
You fill in **one file** with your details, pick a colour, and it's online for free.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FWycliffeMAI%2Fpersonal-website-template&project-name=my-website&repository-name=my-website)

![The eight colour themes](docs/themes.png)

## What you get

- **Home page**: your name, headline, photo, short story, big highlight numbers, selected work, writing and a contact section.
- **About page**: your story as a timeline, experience, skills and education.
- **Projects page**: a card for every project, with filter buttons made from your categories.
- **For AI agents page**: more people now ask an AI assistant about someone before they meet. This page, plus `llms.txt` and plain-text copies of every page, tells assistants who you are using only your own facts.
- **8 colour themes** (forest, ocean, terracotta, plum, slate, gold, rose, midnight) or **any colour you like**.
- **4 letter styles** (modern, classic, rounded, mono), light and dark mode, and a light/dark button for visitors.
- Looks right on phones, loads fast, and shows a proper preview card when you paste the link on LinkedIn.
- Optional: contact form to your email, and **Telegram alerts** for each message and each new visitor.

Every section is optional. Leave it empty and it disappears.

## Set it up (no coding)

You need a free [GitHub](https://github.com/signup) account and a free [Vercel](https://vercel.com/signup) account (sign up to Vercel with GitHub).

1. **Click "Deploy with Vercel"** above. Vercel copies this template into your GitHub and puts the site online. You get an address like `my-website.vercel.app`.
2. **Fill in your details.** On GitHub, open your new repository, click `site.config.js`, then the pencil icon. Replace the sample text with yours and click **Commit changes**. Vercel updates your site within a minute.
3. **Add your photo.** Open the `assets` folder, click **Add file → Upload files**, and upload your photo (for example `me.jpg`). In `site.config.js` write `photo: "assets/me.jpg"`.
4. **Pick your colours.** The sample site shows a small colour picker in the bottom corner. Try the themes, then write your favourite in `theme: "ocean"` (or your own colour in `customColor: "#e4572e"`) and set `themePicker: false`.
5. **Put it on LinkedIn.** Edit your profile → Contact info → Website, and add your address. You can also add it to the Featured section of your profile.

If something is wrong in `site.config.js` (usually a missing quote `"` or comma), Vercel shows a plain message saying where. Your old site stays online until you fix it.

## Use your own domain (optional)

Buy a name such as `yourname.com` from any domain seller (about $10 a year). In Vercel, open your project → **Settings → Domains**, add the name, and follow the two DNS steps it shows. Then write it in `site.config.js` as `url: "https://yourname.com"`.

## Get messages and visit alerts on Telegram (optional)

1. In Telegram, message **@BotFather**, send `/newbot`, and follow the steps. Copy the **token** it gives you.
2. Send any message to your new bot, then open `https://api.telegram.org/bot<token>/getUpdates` in a browser and copy the number after `"chat":{"id":`. That is your **chat ID**.
3. In Vercel: project → **Settings → Environment Variables**. Add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`, then go to **Deployments** and click **Redeploy**.

Now the contact form appears (even without `formEmail`), every message comes to Telegram, and you get a short alert when someone new opens your site, with their rough location, where they came from (for example LinkedIn) and their device. No IP addresses are stored or sent. Open your site once with `?notrack` at the end of the address so your own visits don't alert you.

**Email instead:** set `formEmail: "you@example.com"` in `site.config.js`. Messages go through [FormSubmit](https://formsubmit.co) (free, no account). The first one sends you an activation email: click it once.

**Visitor numbers:** in Vercel, open the project's **Analytics** tab and click Enable. It's free for personal sites and already wired in.

## For developers

- No dependencies. `npm run build` (or `node build.mjs`) turns `site.config.js` into a static site in `dist/`. `npm run dev` serves a preview at http://localhost:3000 and rebuilds on save.
- `theme/style.css` holds the design; each colour theme is one `[data-theme="..."]` block, so adding a theme means copying a block and adding its name and swatch colour to `THEMES` in `build.mjs`.
- `api/contact.js` and `api/visit.js` are Vercel functions, used only when the Telegram variables are set.
- The output in `dist/` is plain HTML, so it also runs on Netlify, Cloudflare Pages or GitHub Pages (build command `node build.mjs`, output folder `dist`). Telegram alerts need Vercel; the email form works anywhere.

## Licence

MIT. Use it, change it, share it.
