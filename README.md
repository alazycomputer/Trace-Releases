# Trace for Windows

Keep notes, checklists, sketches and reference images beside your work.

**[Download Windows Setup · x64 · Unsigned beta](https://github.com/alazycomputer/Trace-Releases/releases/download/v0.33/Trace-Setup-0.33-x64-unsigned.exe)** · [Installer SHA-256](https://github.com/alazycomputer/Trace-Releases/releases/download/v0.33/Trace-Setup-0.33-x64-unsigned.exe.sha256)

> **Unsigned beta** — Windows may show “Unknown publisher” or a SmartScreen warning. This installer has no Windows publisher signature. The signed in-app update list only verifies update downloads.

Quit Trace from the system tray before running Setup. Choose the optional desktop shortcut or open Trace from the Start menu.

[Portable ZIP](https://github.com/alazycomputer/Trace-Releases/releases/download/v0.33/Trace-Windows-x64-0.33.zip) · [Release notes and checksums](https://github.com/alazycomputer/Trace-Releases/releases/tag/v0.33) · [All releases](https://github.com/alazycomputer/Trace-Releases/releases)

### New in v0.33

- Press Enter before a reminder or link to keep it on the original line. Drag the grip to move it deliberately.
- In **Settings → Reminders**, set different times for Today, Tomorrow and This Evening. Existing reminders keep their times.
- In **Settings → Backup & sync**, choose the same private OneDrive folder on both PCs. Trace keeps an offline copy and exchanges saved notes and original images. After OneDrive finishes, select **Check now** on both PCs and compare their library revisions. The indicator reports local folder checks. OneDrive reports cloud transfer status.

Back up both libraries before connecting. Anyone with folder access can read ordinary notes. If two offline edits conflict, Trace keeps both versions for review.

## Portable setup

1. Download the **Trace-Windows-x64** ZIP. The GitHub-generated source archives contain only release information.
2. Extract the ZIP to a writable folder. Open **TraceNotes.exe**. Windows x64 and the Microsoft Edge WebView2 Runtime are required.
3. Start with an empty workspace or explore the sample studio. Open the included Quick Start guide for shortcuts, privacy details and backup instructions.

If you already use Trace, back up the library, quit the old version from its tray icon and launch the new version. Existing notes and model downloads stay in the same Windows profile.

## Updates inside Trace

From v0.32 onward, open **Settings → About → Check for updates**. No GitHub account, token or separate client is required.

- **Beta** includes early releases. Switch off **Include beta releases** to follow Stable.
- Automatic checks and optional background downloads are under **Update settings**.
- Trace verifies the signed release list, package digest and executable version. You choose when to install and restart.

## Distribution

This repository hosts Windows releases and the signed update list. The application source is private. The Windows executable is currently unsigned. Use the accompanying SHA-256 files to check manually downloaded packages. The ZIP includes license texts and third-party acknowledgements.

Maintained by [aLazyComputer](https://github.com/alazycomputer).
