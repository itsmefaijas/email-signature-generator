# Email Signature Generator

Make a clean **HTML email signature** with your name in **English and Arabic**, title, phone, WhatsApp, website, address and logo, then copy it straight into **Gmail** or **Outlook**.

**Live demo:** https://itsmefaijas.github.io/email-signature-generator/

- Three layouts: logo on the left, top bar, text only
- Table-based HTML with inline styles, which is what email programs understand
- Click-to-call, WhatsApp and email links
- Copy as rich text, as HTML source, or as plain text
- Every value is escaped and only `https`/`http`/`mailto`/`tel` links are allowed, so pasted text cannot inject code
- Your details are saved on this device only

## Tests

```bash
node --test
```

## License

MIT © Faijas Thacharakkal
