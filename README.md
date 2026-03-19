# FBCLID Remover

Chrome Manifest V3 extension that automatically removes the `fbclid` query parameter from page URLs.

## What it does

- Watches top-level navigations in Chrome.
- Detects URLs that contain `fbclid`.
- Reloads the current tab with the same URL after removing only `fbclid`.
- Leaves all other query parameters, the path, and the hash fragment unchanged.

## Install locally

1. Open `chrome://extensions`.
2. Enable `Developer mode`.
3. Click `Load unpacked`.
4. Select this folder.

## Examples

- `https://example.com/?fbclid=123` -> `https://example.com/`
- `https://example.com/?a=1&fbclid=123&b=2` -> `https://example.com/?a=1&b=2`
- `https://example.com/?fbclid=123#section` -> `https://example.com/#section`

## Notes

- The extension applies to all `http` and `https` pages, not only Facebook-origin clicks.
- Only `fbclid` is removed in this version.
- Subframe navigations are ignored.
