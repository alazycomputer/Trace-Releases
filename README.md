# Trace for Windows

Keep notes, checklists, sketches and reference images beside your work.

**[Download Windows Setup · x64 · Unsigned beta](https://github.com/alazycomputer/Trace-Releases/releases/download/v0.43/Trace-Setup-0.43-x64-unsigned.exe)** · [Installer SHA-256](https://github.com/alazycomputer/Trace-Releases/releases/download/v0.43/Trace-Setup-0.43-x64-unsigned.exe.sha256)

> **Unsigned beta** — Windows may show “Unknown publisher” or a SmartScreen warning. This installer has no Windows publisher signature. The signed in-app update list only verifies update downloads.

Quit Trace from the system tray before running Setup. Choose the optional desktop shortcut or open Trace from the Start menu.

[Portable ZIP](https://github.com/alazycomputer/Trace-Releases/releases/download/v0.43/Trace-Windows-x64-0.43.zip) · [Release notes and checksums](https://github.com/alazycomputer/Trace-Releases/releases/tag/v0.43) · [All releases](https://github.com/alazycomputer/Trace-Releases/releases)

### New in v0.43

- **Turn from either lower corner.** Click or tap the right corner for the next note or the left for the previous one. Drag inward to see the sheet beneath it. The outer edge still resizes the window.
- **Flick to finish.** On a slow pull, release past halfway to turn the page or release early to return. A fast pull toward either end nudges the spring in that direction. The sheet settles at one end every time.
- **Steadier finish.** The revealed sheet stays visible while the new editor takes over. Stray trackpad motion immediately after a manual turn no longer starts another one.

### Also available from v0.42

- **See the page underneath.** Scroll on a stack’s top bar to uncover the next or previous note as the top sheet lifts. A locked page shows only its lock cover.
- **Smoother wheel turns.** The paper glides between wheel steps and responds to small scrolling movements. Reverse to pull the sheet back or pause to cancel. Choose wheel travel under **Settings → Floating notes → Stacked notes**.
- **Clearer view.** The floating project button no longer displays a tooltip over the page.

### Also available from v0.41

- **Move a whole list section.** Hover over a numbered or bulleted line and drag the grip on the left. Child items follow their parent. The blue line marks the destination. Numbering updates automatically, and Ctrl + Z undoes the move.
- **Turn a page with the wheel.** Scroll on the top bar of a stack. The sheet follows your movement. Scroll back to reverse, or pause to cancel a partial turn. Use **Settings → Floating notes → Stacked notes** to adjust wheel travel or switch back to one step per page.
- **Preview the motion.** Changing the page turn style previews it on your visible floating notes. Click **Replay** to see it again. Your stack order stays the same.
- **Open Trace** from the stack count menu without separating your notes.

### Also available from v0.40

- **Lists that renumber.** Type `1.` or `-` followed by Space, or select lines and choose numbering or bullets under **Aa**. Enter continues the list. Tab creates a child item and Shift + Tab brings it back. Press Enter on an empty item to leave the list.
- **Paste paths as links.** Copy a file or folder path from Explorer and paste it into a note. Trace checks local and mapped drives. Available paths become inline links and missing or slow paths stay as text.
- **Paper turns.** Choose Corner curl, Peel and settle, Fan out, Gentle tilt or No animation under **Settings → Floating notes → Page turn**. Scroll over a stack’s header in either direction.
- **Screen handle.** Right-click to open Trace, show or hide floating notes, or jump to handle settings.

### Also available from v0.39

- **Background updates.** Trace checks at startup and every four hours. The top bar shows the available update and download progress. Click to update sooner or postpone for an hour from the notification.
- **Automatic restart.** With automatic checks enabled, Trace downloads and verifies the package, waits for a minute of inactivity, then saves, checks a backup and restarts in the background. Turn off **Install automatically when idle** under **Settings → About → Update settings** to choose when to restart.
- **One PIN for your notes.** Set up a PIN once. Hover over a card to lock it. After unlocking, the open padlock stays visible. Click it to lock again without entering your PIN. Existing PIN users confirm it once per PC to enable one-click locking.
- **Shared libraries.** Update every PC to v0.39 or later before locking notes. Earlier builds can’t open the new locks. Existing locks and recovery keys continue to work. Unlocked notes remain readable on synced PCs until you lock them again.

### Also available from v0.38

- **A quieter desktop.** Switch to another window to hide file, folder and web links and the Logbook. Click the floating note to bring them back. Inline reminders and deadlines stay visible.
- **Keep links in the main window.** Choose Settings → Floating notes → Always hide links in floating notes. The full editor still shows every link and completed task.

### Also available from v0.37

- **Stack floating notes.** Line up their top bars and release when the stack hint appears. Scroll on the header to switch sheets. Click the stack icon to separate a note. Hold Alt while dragging to avoid stacking.
- **Try four new paper styles.** Choose Curled page, Ruled pad, Graph paper or Dot grid in Settings → Appearance. Sketch pen, Pencil and Technical pen work offline.
- **Discover unused tools.** Open the lightbulb, search the tips and save an example and its steps as a new note. Dismiss individual suggestions or turn them off in Appearance.
- **Install downloaded updates.** After verification, About keeps Install now available. Trace rechecks saved downloads after restart. Retry verification reuses the saved ZIP when Windows temporarily blocks access.

If your previous build keeps returning to Download update, quit Trace from the tray and run the v0.43 Setup linked above once. Back up your notes first.

### Library and lock controls from v0.36

- **Open existing library** on the welcome screen or in **Settings → Backup & sync**. Select the synced **Trace Library** folder on your second PC. Wait for OneDrive to finish syncing first.
- **Merge libraries** syncs both ways and keeps conflicting edits separately. **Replace this PC’s library** starts with the shared notes alone. Trace verifies a local backup of your previous notes under **Backups → Library changes** before switching. Keep this backup private.
- **Lock a note in place** with the padlock on its card or in the editor. Its title, text, tasks and pictures are hidden. Find it on the board or in **Locked**. Enter the PIN to open it and lock it again when done. Unlocking syncs across PCs. On a new PC, protected notes may require the recovery key.

### Upgrading your library

**Before upgrading**, save a separate .trace backup, let all PCs finish syncing and quit older versions. Update every connected PC to v0.43 before editing again. When upgrading from v0.34 or earlier, the first launch converts the library and recognized sync files automatically. Earlier versions cannot read the new files. Keep your older backup private if you need to revert.

- Notes, images, thumbnails, settings and previous note revisions use automatic Windows profile encryption. There is no new password, account or key to enter.
- Use Backup & sync to move data between PCs. Copying the local Library directory alone does not transfer Windows protection.
- **Anyone with your synced folder or a portable .trace backup can open ordinary notes.** Transfer files carry their own decoding information. They provide no access control against someone with the files. Keep folders private and use Locked Notes for sensitive material. Existing lock credentials are unchanged.
- Existing exports, older cloud versions and files linked outside Trace can remain readable. Earlier backup formats are still supported for import.

### Updates in v0.34

- **Download progress** shows the percentage, downloaded and total size, remaining data, recent speed and estimated time. You can cancel before installation.
- **Install now** appears after package verification. Trace saves open notes and checks a local recovery backup before closing. If saving or backup verification fails, the app stays open.
- **Automatic restart** opens the new version. If startup fails, the updater attempts to restore the previous app files.

These controls apply to updates started from v0.34 onward. Earlier builds use their existing installer. Find the new recovery files in the **Backups → Updates** folder under the local Trace data folder. Open **Settings → Backup & sync → Restore** to review one. The backups contain ordinary notes and images, so keep them private. Locked notes retain their encryption.

### OneDrive and reminders in v0.33

- Press Enter before a reminder or link to keep it on the original line. Drag the grip to move it deliberately.
- In **Settings → Reminders**, set different times for Today, Tomorrow and This Evening. Existing reminders keep their times.
- In **Settings → Backup & sync**, choose the same private OneDrive folder on both PCs. Trace keeps an offline copy and exchanges saved notes and original images. After OneDrive finishes, select **Check now** on both PCs and compare their library revisions. The indicator reports local folder checks. OneDrive reports cloud transfer status.

Back up both libraries before connecting. Anyone with folder access can read ordinary notes. If two offline edits conflict, Trace keeps both versions for review.

## Portable setup

1. Download the **Trace-Windows-x64** ZIP. The GitHub-generated source archives contain only release information.
2. Extract the ZIP to a writable folder. Open **TraceNotes.exe**. Windows x64 and the Microsoft Edge WebView2 Runtime are required.
3. Open an existing synced library, start empty or explore the sample studio. Open the included Quick Start guide for shortcuts, privacy details and backup instructions.

If you already use Trace, back up the library, quit the old version from its tray icon and launch the new version. Existing notes and model downloads stay in the same Windows profile.

## Updates inside Trace

From v0.32 onward, open **Settings → About → Check for updates**. No GitHub account, token or separate client is required.

- **Beta** includes early releases. Switch off **Include beta releases** to follow Stable.
- Automatic checks and optional background downloads are under **Update settings**.
- Trace verifies the signed release list, package digest and executable version. Turn off automatic installation for manual restarts.

## Distribution

This repository hosts Windows releases and the signed update list. The application source is private. The Windows executable is currently unsigned. Use the accompanying SHA-256 files to check manually downloaded packages. The ZIP includes license texts and third-party acknowledgements.

Maintained by [aLazyComputer](https://github.com/alazycomputer).
