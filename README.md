# decode-the-web 🔍

**Learn how websites really work — by reading the requests they make.**

Every modern website is a front-end talking to an API. Open your browser's DevTools, click around, and you can watch the whole conversation: which endpoints are called, what data comes back, how pagination and authentication work. `decode-the-web` is a free, beginner-friendly course that teaches you to read that conversation, and then to build small browser tools on top of it.

> 🇫🇷 **Version française plus bas.** Le projet est né en France et accueille les contributions en français comme en anglais.

---

## What you'll learn

| # | Lesson | You'll be able to… |
|---|--------|--------------------|
| 01 | [The Network tab](lessons/01-network-tab.md) | Watch every request a page makes and filter the noise |
| 02 | Reading JSON responses *(coming soon)* | Understand the shape of an API response |
| 03 | Endpoints, params & pagination *(coming soon)* | Spot how a site loads "the next page" |
| 04 | Headers, cookies & auth *(coming soon)* | Understand why a request works in your browser but not in a script |
| 05 | Your first browser extension *(coming soon)* | Log and display API data with a Chrome extension |
| 06 | Ethics & terms of service *(coming soon)* | Know what you're allowed to do with what you find |

Every lesson uses **public, open APIs** (e.g. [JSONPlaceholder](https://jsonplaceholder.typicode.com), [Open Library](https://openlibrary.org/developers/api), [PokéAPI](https://pokeapi.co)) so you can practice without breaking anyone's rules.

## Quick start

1. Clone the repo:
   ```bash
   git clone https://github.com/lancevntd/decode-the-web.git
   ```
2. Open [lesson 01](lessons/01-network-tab.md) and follow along in Chrome.
3. Try the first example: [`examples/01-network-logger`](examples/01-network-logger) — a tiny Chrome extension that logs API calls made by a page.

## Responsible use

This project teaches you to **understand** websites, not to abuse them. Before building anything on top of a site's private API, read its terms of service. Many sites forbid automated access. Don't scrape personal data, don't hammer servers, and don't bypass logins or protections. See [lesson 06](#what-youll-learn) (coming soon).

## Contributing

**Beginners are very welcome — this is a learning project.** You don't need to be an expert to help: fixing a typo, translating a lesson or adding an example all count.

- Look for issues labelled [`good first issue`](../../issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)
- Read [CONTRIBUTING.md](CONTRIBUTING.md) (5 minutes)
- Open a pull request — we review every one

## License

[MIT](LICENSE) — free to use, share and modify.

---

## 🇫🇷 En français

**Comprends comment marchent vraiment les sites web, en lisant les requêtes qu'ils envoient.**

Derrière chaque site, il y a une API. Avec les DevTools de ton navigateur, tu peux voir toute la conversation : quels endpoints sont appelés, quelles données reviennent, comment marchent la pagination et l'authentification. `decode-the-web` est un cours gratuit, pensé pour les débutants, qui t'apprend à lire cette conversation puis à créer tes propres petits outils (extensions Chrome) par-dessus.

**Tu veux contribuer ?** Même si tu débutes : corriger une faute, traduire une leçon ou ajouter un exemple, ça compte. Regarde les issues `good first issue` et lis [CONTRIBUTING.md](CONTRIBUTING.md).
