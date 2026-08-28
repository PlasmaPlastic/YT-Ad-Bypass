# YT Ad Bypass - Back/Forward Trick

> A lightweight Chrome Extension that bypasses YouTube ads using the browser history back/forward trick.

## 💡 The Discovery

When watching YouTube, ads can sometimes interrupt the video.

By accident, I discovered that when an ad appears, pressing **Back** and then **Forward** again can cause the ad to disappear and return directly to the video.

This extension automates that trick.

<p align="center">
  <img src="https://i.pinimg.com/736x/bb/51/a5/bb51a53306a70ff02f4ad3c0ac8e47b2.jpg" width="200">
  <img src="https://i.pinimg.com/736x/02/c1/06/02c1062c0e111ebd8b83c8d8b77d6283.jpg" width="200">
  <img src="https://i.pinimg.com/736x/70/74/b1/7074b1cb22a6c385fe8113008218d451.jpg" width="200">
</p>


## ⚙️ How It Works

### 1. Detects Ads

Checks whether YouTube is currently displaying an advertisement by detecting:

* `html.ad-showing`
* `.ytp-ad-module`

### 2. Hotkey Trigger

When you press:

```text
Alt + A
```

The extension first checks whether an ad is actually playing.

### 3. Bypass Logic

* 🟢 **NO AD** → Does nothing.
* 🔴 **AD DETECTED** → Executes:

```text
history.back()
↓
history.forward()
```

The process repeats until the ad disappears.

### 4. Safe Mode

To prevent infinite loops, the extension automatically stops after **15 attempts**.

> Pressing `Alt + A` during normal video playback does nothing.

## ✨ Features

* 🚀 **Lightweight** — No external libraries, under 10 KB
* 🔒 **Privacy Focused** — No data collection
* ⌨️ **Simple Hotkey** — `Alt + A`
* 🔴 **Visual Button** — Adds a `BYPASS AD` button to the video player
* 🧠 **Smart Detection** — Only activates when an ad is detected
* 🛡️ **Safe Mode** — Automatically stops after 15 attempts

## 📦 Installation

1. Download or clone this repository.

```bash
git clone https://github.com/YOUR_USERNAME/YT-Ad-Bypass.git
```

2. Open Chrome and go to:

```text
chrome://extensions
```

3. Enable **Developer mode** in the top-right corner.

4. Click:

```text
Load unpacked
```

5. Select the folder containing:

```text
manifest.json
```

## 🎮 Usage

1. Open a YouTube video:

```text
youtube.com/watch
```

2. When an advertisement appears, press:

```text
Alt + A
```

3. The extension will automatically perform the back/forward trick until the advertisement disappears.

### Changing the Hotkey

If `Alt + A` conflicts with another shortcut, you can change it here:

```text
chrome://extensions/shortcuts
```

## 📁 Project Structure

```text
YT-Ad-Bypass/
│
├── manifest.json    # Extension configuration (Manifest V3)
├── background.js    # Listens for the hotkey command
└── content.js       # Ad detection and bypass logic
```
A follow gives me the motivation to keep going!

