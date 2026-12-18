# Lesson 01 — The Network tab

**Goal:** watch every request a web page makes, and find the one that carries the data you see on screen.

⏱️ 15 minutes · 🧰 Google Chrome

---

## 1. Open DevTools

On any page, press **F12** (or **Cmd + Option + I** on Mac), then click the **Network** tab.

The list is empty: DevTools only records requests made *while it's open*. Reload the page (**Ctrl + R** / **Cmd + R**) and watch it fill up.

## 2. Filter the noise

A page loads dozens of things: images, fonts, scripts, styles. The data usually lives in **Fetch/XHR** requests. Click the **Fetch/XHR** filter at the top.

Now you're only seeing the requests the page makes to talk to its API.

## 3. Practice on a public API

Open [https://openlibrary.org/search?q=harry+potter](https://openlibrary.org/search?q=harry+potter) with the Network tab open (Fetch/XHR filter on).

1. Click on a request in the list.
2. Look at the **Headers** tab: the **Request URL** tells you which endpoint was called.
3. Look at the **Preview** tab: this is the data the server sent back, formatted as a tree.

🔎 **Your turn:** find the request whose response contains the list of books. What's its URL?

<details>
<summary>Hint</summary>

Look for a URL containing `search.json`. Open it directly in a new tab: you're now reading the raw API, without the website around it.
</details>

## 4. What you just learned

- A page = a front-end + calls to an API.
- The **Fetch/XHR** filter shows those calls.
- **Headers** = what was asked. **Preview / Response** = what came back.

## Exercise

Go to [https://pokeapi.co](https://pokeapi.co), type `pikachu` in the test box, and find in the Network tab the request that returns Pikachu's data. Write down:
- the full URL,
- the name of one field in the response that contains his abilities.

➡️ Next: Lesson 02 — Reading JSON responses *(coming soon — want to write it? Open an issue!)*
