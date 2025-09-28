# Urdu Hand Demo (Simple test repo)

This is a **very simple demo** you can upload to GitHub and run locally to test the upload → video pipeline.
It does **not** create full hand-drawn animations — it creates a plain white video and attaches your uploaded audio to it.
The purpose: let you test uploading audio and getting back an MP4 (so you can see the pipeline working).

---
## Files in this repo (what you'll get)
- `server/index.js` — Node/Express server that accepts audio uploads and makes a short MP4 with the audio.
- `server/package.json` — server npm manifest
- `server/.env.example` — optional env example
- `client/index.html` — simple web page to upload audio and see results
- This README explains how to run, and how to upload to GitHub via the web (no Git required).

---
## Very Easy Steps (non-technical) — Upload to GitHub (web) and test locally

### Option A — Upload files to GitHub (if you want the repo on GitHub)
1. Download and extract the ZIP I gave you (or copy the files).
2. Sign in to github.com and click the **+** (top-right) → **New repository**.
3. Enter repository name (e.g. `urdu-hand-demo`), leave "Initialize this repository with a README" **unchecked**, then click **Create repository**.
4. On the new repo page click **Add file** → **Upload files**.
5. Open the folder where you extracted the ZIP, select **all files and folders inside it** (not the outer zip) and drag them to the browser window. Wait until upload finishes, then commit the changes.
6. Your code is now on GitHub.

> Note: GitHub web will upload the files as-is. It will not run them — to run the server you must run it on your computer (instructions below).

---
## Test it locally (very easy)

**What you need**: Node.js (LTS) and ffmpeg installed on your computer. These are one-time installs.

### 1) Install Node.js
- Go to https://nodejs.org and download the **LTS** installer for your OS, then run it and follow the installer steps.
  - After install, open a terminal/command prompt and run: `node -v` and `npm -v` to check (you should see versions).

### 2) Install ffmpeg
- ffmpeg is a small free program used to create the MP4 video.
- Quick check: after installing, in a terminal run `ffmpeg -version`. If it prints info, you are good.
- **Windows** (simple): search web for "ffmpeg windows download" and download a static build (look for a site like gyan.dev or BtbN). Extract the downloaded zip, and add the `bin` folder to your Windows PATH (so `ffmpeg -version` works).
- **macOS** (simple): if you have Homebrew, run `brew install ffmpeg`. Or download a macOS build from ffmpeg.org.
- If any of that is confusing, tell me your OS (Windows or macOS) and I'll give step-by-step for that OS.

### 3) Run the server (3 clicks-ish)
1. Extract the ZIP into a folder (e.g. `C:\Users\You\Downloads\urdu-hand-demo` on Windows).
2. Open Terminal / Command Prompt.
3. Run these commands (copy-paste each line):

```bash
# go to server folder
cd path/to/extracted/urdu-hand-demo/server

# install small node packages (one-time)
npm install

# start the server
node index.js
```

4. You will see `Server listening on http://localhost:4000` in the terminal.
5. Open your web browser and go to `http://localhost:4000` and you will see a very simple page to upload an audio file.

### 4) Test with audio (super easy)
- On the web page click **Choose audio** and select an MP3 or WAV file (small file is fine, under 1 minute recommended).
- Click **Upload & Generate**.
- Wait — the page will show status. When done, you will see a link to download the MP4. Click to play it — it will be a plain white video with your audio playing (this proves pipeline works).

---
## If you want me to do more (I can do now)
- I can produce a ZIP file for you (tiny) so you can download it and follow the steps above. ✅
- I can also create step-by-step **Windows-only** instructions to install ffmpeg and Node.js with screenshots (text only) if you tell me your OS.
- I can later upgrade the repo to call real STT and image-generation APIs (requires API keys).

---
If anything fails, copy the exact error message and paste it here — I will help fix it step-by-step.
