# PDF Parse API (Node.js + Express)

Simple Express server exposing an API to upload a PDF and return the concatenated text using `pdf-parse`.

## Endpoints

- `GET /health` — health check
- `POST /api/parse-pdf` — form-data with field name `file` containing a PDF. Returns JSON with `pages` and `text`.

## Setup

```bash
# Install dependencies
npm install

# Start in dev mode (auto-restart)
npm run dev

# Start normally
npm start
```

Server listens by default on `http://localhost:3000`.

## Example Requests

- curl (Git Bash or WSL):
```bash
curl -X POST \
  -F "file=@/absolute/path/to/your.pdf" \
  http://localhost:3000/api/parse-pdf
```

- Windows PowerShell (use curl.exe explicitly for -F):
```powershell
curl.exe -X POST -F "file=@C:\\absolute\\path\\to\\your.pdf" http://localhost:3000/api/parse-pdf
```

- JavaScript fetch example:
```js
const form = new FormData();
form.append('file', myFileInput.files[0]);

fetch('http://localhost:3000/api/parse-pdf', {
  method: 'POST',
  body: form
}).then(r => r.json()).then(console.log).catch(console.error);
```

## Notes

- Max upload size is 10MB (configurable in `server.js`).
- Only MIME type `application/pdf` is accepted.
- Output includes `pages` (if available) and full `text` extracted by `pdf-parse`.
