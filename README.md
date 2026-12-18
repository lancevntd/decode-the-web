# Example 01 — Network Logger

A tiny Chrome extension that adds an **API Logger** tab to DevTools. It lists every JSON request the page makes, with the top-level keys of each response, so you can see the "shape" of a site's API at a glance.

## Install

1. Go to `chrome://extensions`
2. Turn on **Developer mode** (top right)
3. Click **Load unpacked** and select this folder
4. Open any page, press F12, click the **API Logger** tab, reload the page

Try it on [openlibrary.org](https://openlibrary.org) or [pokeapi.co](https://pokeapi.co).

## How it works

- `manifest.json` declares a `devtools_page`
- `devtools.js` creates the panel
- `panel.js` uses `chrome.devtools.network.onRequestFinished` to read each finished request — no special permissions needed, it only sees what DevTools already sees

## Ideas to extend it (great first PRs!)

- Add a search box to filter by URL
- Click a row to show the full JSON
- Export the list as a `.json` file
