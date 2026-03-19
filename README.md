# redirect301

Minimal Node.js + Express app for Heroku that permanently redirects all requests from an old domain to a new domain while preserving path and query string.

## How it works

Every request is answered with HTTP 301 and redirected to:

`NEW_DOMAIN + original path + original query`

Example:

- Request: `http://old-domain.com/blog/post-1?ref=abc`
- Redirect: `https://new-domain.com/blog/post-1?ref=abc`

## Local run

1. Install dependencies:

```bash
npm install
```

2. Set your target domain and start:

```bash
# PowerShell
$env:NEW_DOMAIN="https://new-domain.com"
npm start
```

## Deploy on Heroku

1. Login and create app:

```bash
heroku login
heroku create your-redirect-app
```

2. Set the new domain destination:

```bash
heroku config:set NEW_DOMAIN=https://new-domain.com
```

3. Deploy:

```bash
git add .
git commit -m "Add 301 redirect app"
git push heroku main
```

4. Configure your old domain DNS to point to Heroku and verify:

```bash
heroku open
```

## Notes

- Heroku injects `PORT`; the app uses it automatically.
- Keep `NEW_DOMAIN` with protocol (`https://...`).
- Redirect is permanent (HTTP 301).

