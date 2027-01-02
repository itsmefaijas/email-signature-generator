# Email Signature Generator

Make a clean **HTML email signature** with your name in **English and Arabic**, title, phone, WhatsApp, website, address and logo, then copy it straight into **Gmail** or **Outlook**.

**Live demo:** https://itsmefaijas.github.io/email-signature-generator/

- Three layouts: logo on the left, top bar, text only
- Table-based HTML with inline styles, which is what email programs understand
- Click-to-call, WhatsApp and email links
- **Social links** (LinkedIn, Instagram, X, Facebook), a **button** such as "Book a meeting", a **disclaimer** line and a job title in Arabic
- **Team signatures**: paste a list of names, titles, phones and emails and download one page with a signature for everyone
- **Download a .htm file** for Outlook for Windows
- Copy as rich text, as HTML source, or as plain text
- Every value is escaped and only `https`/`http`/`mailto`/`tel` links are allowed, so pasted text cannot inject code
- Your details are saved on this device only

## Tests

```bash
node --test
```

## License

MIT © Faijas · AutoTechServe
