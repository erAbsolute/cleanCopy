# Clean Copy - Firefox Extension

A lightweight Firefox extension that copies the current page URL with or without query parameters. Useful for removing trackers and sharing clean URLs.

## Features

✨ **Two Copy Modes:**
- **Copy URL**: Copies the full URL with all query parameters
- **Copy Clean URL**: Removes query parameters and URL fragments (tracker removal)

🎯 **Easy Access:**
- **Navbar Button**: Click the extension icon in the Firefox toolbar
- **Keyboard Shortcuts**: Use customizable keyboard shortcuts for quick copying
  - Default: `Ctrl+Alt+C` (with parameters)
  - Default: `Ctrl+Alt+X` (without parameters)

⚙️ **Customizable:**
- Change keyboard shortcuts from the Options page
- Settings are synced across devices (if you have Firefox sync enabled)

🔒 **Privacy:**
- 100% client-side operation
- No data collection or external requests
- No permissions to track your browsing

## File Structure

```
cleanCopy/
├── manifest.json              # Extension configuration (Manifest V3)
├── background.js              # Service worker - core logic
├── popup/
│   ├── popup.html            # Popup UI
│   ├── popup.js              # Popup event handlers
│   └── popup.css             # Popup styling
├── options/
│   ├── options.html          # Settings page
│   ├── options.js            # Settings logic
│   └── options.css           # Settings styling
├── icons/
│   ├── icon-16.svg           # 16px toolbar icon
│   ├── icon-32.svg           # 32px icon
│   ├── icon-48.svg           # 48px icon
│   └── icon-96.svg           # 96px icon
└── README.md                 # This file
```

## Installation

### Method 1: Manual Installation (Development)

1. Open Firefox and go to `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Navigate to the `cleanCopy` folder and select `manifest.json`
4. The extension is now installed

### Method 2: Package as XPI (For Distribution)

1. Open the folder containing all extension files
2. Select all files and create a ZIP archive
3. Rename the `.zip` to `.xpi`
4. Open the XPI file in Firefox to install

## Usage

### Via Popup (Toolbar Button)

1. Click the **Clean Copy** icon in the Firefox toolbar
2. A popup window appears with two buttons
3. Click either button to copy the URL

### Via Keyboard Shortcuts

- **Ctrl+Alt+C**: Copy URL with parameters (full URL)
- **Ctrl+Alt+X**: Copy URL without parameters (clean URL)

### Customize Shortcuts

1. Click the **⚙️ Options** button in the popup
2. Or right-click the extension icon → "Options"
3. Enter your preferred keyboard shortcuts
4. Valid format examples: `Ctrl+Alt+C`, `Alt+Shift+X`, `Ctrl+Alt+D`
5. Click "Save Settings"

**Valid Key Combinations:**
- Modifier: `Ctrl`, `Alt`, `Command`, or `MacCtrl`
- Optional: `Shift` (Ctrl+Alt+Key or Alt+Shift+Key)
- Key: A-Z, 0-9, F1-F12, Comma, Period, Home, End, PageUp, PageDown, Space

## How It Works

### Copy with Parameters
Copies the full URL exactly as shown in the address bar:
- `https://example.com/page?utm_source=twitter&utm_medium=social`

### Copy without Parameters
Strips query parameters and fragments to remove trackers:
- `https://example.com/page`

Example:
- **Original URL:** `https://amazon.com/product?ref=tracking&campaign=ads#reviews`
- **Clean URL:** `https://amazon.com/product`

## Keyboard Shortcut Format

**Format:** `[Modifier]+[Shift]+[Key]`

Examples:
- ✅ `Ctrl+Alt+C` — Control + Shift + C
- ✅ `Alt+Shift+X` — Alt + Shift + X
- ✅ `Ctrl+Alt+1` — Control + Shift + 1 (number)
- ✅ `Alt+Shift+F5` — Alt + Shift + F5 (function key)
- ❌ `Ctrl+C` — Missing Shift (or use different key)
- ❌ `Command+Option+C` — Use macOS-specific names only on Mac

**Available Keys:**
- Letters: A-Z (case-insensitive)
- Numbers: 0-9
- Function: F1-F12
- Special: Comma, Period, Home, End, PageUp, PageDown, Space, Delete, Insert

## Permissions

The extension uses minimal permissions:
- **`activeTab`**: Only active when needed to get current tab's URL
- **`storage`**: Saves your custom keyboard shortcuts

## Technical Details

- **Manifest Version**: 3 (Modern Firefox standard)
- **Service Worker**: Background script handles all operations
- **Storage API**: Browser.storage.sync for cross-device settings
- **Clipboard API**: navigator.clipboard for secure copying

## Troubleshooting

### Keyboard Shortcut Not Working
1. Open Options page
2. Check that your shortcut is in correct format
3. Ensure it's not conflicting with Firefox or system shortcuts
4. Restart Firefox after changing shortcuts

### Extension Icon Not Visible
1. Right-click Firefox toolbar
2. Customize toolbar (or "Customize")
3. Find "Clean Copy" and drag it to the toolbar

### Popup Not Opening
1. Try using the keyboard shortcut instead
2. Reload the extension from `about:debugging`
3. Check browser console for errors (Ctrl+Alt+K)

## Development Notes

### Files Overview

- **manifest.json**: Declares all extension metadata, permissions, and icon sizes
- **background.js**: Service worker with URL processing logic
- **popup/**: UI for manual copying
- **options/**: Settings page for keyboard shortcuts
- **icons/**: SVG icons for different sizes

### Core Functions

- `getFullUrl()`: Retrieves current tab's URL
- `getCleanUrl()`: Strips query parameters using URL API
- `copyToClipboard()`: Uses Clipboard API for secure copying
- Message passing between components via `browser.runtime.onMessage`

## Future Enhancements

Potential features for future versions:
- Context menu option to copy URL
- Copy history (last 10 URLs)
- Preset URL transformations
- Export/import custom shortcuts
- Dark mode for options page

## License

Open source - feel free to modify and distribute

## Support

For issues or feature requests, document them and refer to Firefox Developer documentation:
- https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions
- https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API

---

**Version:** 1.0.0  
**Last Updated:** May 2026
