# Gold & Silver

**[Start the interactive course](https://mondiversi.github.io/mondiversi-gold/)** · [English edition](https://mondiversi.github.io/mondiversi-gold/en/index.html) · [Mondiversi](https://www.mondiversi.me/)

How much fine gold does a coin contain? What can a caliper or a density measurement tell you about a bar? Explore practical checks, record measurements and follow the history of precious metals through the Mondiversi archive.

[![Gold coins from the Mondiversi collection](assets/images/curious-golden-coins-ba629c9.webp)](https://mondiversi.github.io/mondiversi-gold/)

## Start with an object

- [Test a coin](https://mondiversi.github.io/mondiversi-gold/en/how-to-test-a-coin.html) and compare its weight and dimensions with the reference specifications.
- [Test a bullion bar](https://mondiversi.github.io/mondiversi-gold/en/how-to-test-a-bullion-bar.html) and record what the packaging allows you to measure.
- [Explore the tools](https://mondiversi.github.io/mondiversi-gold/en/gold-and-silver-testing-tools.html) and find printable accessories for calipers and magnets.
- [Open the lab](https://mondiversi.github.io/mondiversi-gold/en/index.html#lab) to experiment with prices, density and fine metal content.
- [Browse the resources](https://mondiversi.github.io/mondiversi-gold/en/index.html#resources) for ten spreadsheets and four 3D model folders.

The ten modules cover alloys, testing, counterfeits, storage, silver, monetary history, purchasing power, investments, mining and the original articles. The handbook links each topic to related readings. Measurement worksheets can be printed or exported as CSV.

## Data from the original spreadsheets

The archive has six tables transcribed from the author's illustrations and a tabular version of the annual return chart. The tables are included in each language's HTML and lesson data. Select a heading to sort, switch to cards on a narrow screen, or expand the original illustration below each table. Historical values use the dates and assumptions of the original examples. Ratios are calculated before rounding.

- [Metals, alloys and chemical symbols](en/density-magnetism-and-sound-in-precious-metals.html#data-metals)
- [Purchasing power of six Italian coins](en/italian-gold-and-silver-lire.html#data-coins)
- [Italian lira, euro and gold, 1861–2021](en/gold-italian-lira-and-euro-over-time.html#data-itl-eur)
- [Trading costs and break-even returns](en/italian-tax-reporting-and-physical-gold.html#data-fees)
- [Annual returns by product](en/gold-bonds-and-sp500-returns.html#data-returns)

## Content and maintenance

The course comprises 145 pages per language plus each language’s index. The interactive content is in `assets/locales/` and the interface code in `assets/js/`. Keep the translated reader pages and their interactive equivalents in sync. English URL slugs and section anchors are shared across all languages. Reader pages, in-course navigation, sharing links and the sitemap use the same public routes.

Original documents and 3D files remain in the [Mondiversi file archive](https://www.mondiversi.me/files/). Link to the original files and folders directly. Course images stay in this repository. Historical prices are examples from the archive. Tax discussions refer specifically to Italy and should be checked against current local rules.

## Languages and display

The course detects the browser language, falls back to English and remembers manual selections. Choose automatic, light or dark display mode. Preferences are stored per browser and website.

[English](https://mondiversi.github.io/mondiversi-gold/en/index.html) · [Italiano](https://mondiversi.github.io/mondiversi-gold/it/index.html) · [العربية](https://mondiversi.github.io/mondiversi-gold/ar/index.html) · [Deutsch](https://mondiversi.github.io/mondiversi-gold/de/index.html) · [Ελληνικά](https://mondiversi.github.io/mondiversi-gold/el/index.html) · [Español](https://mondiversi.github.io/mondiversi-gold/es/index.html) · [فارسی](https://mondiversi.github.io/mondiversi-gold/fa/index.html) · [Français](https://mondiversi.github.io/mondiversi-gold/fr/index.html) · [עברית](https://mondiversi.github.io/mondiversi-gold/he/index.html) · [हिन्दी](https://mondiversi.github.io/mondiversi-gold/hi/index.html) · [Bahasa Indonesia](https://mondiversi.github.io/mondiversi-gold/id/index.html) · [日本語](https://mondiversi.github.io/mondiversi-gold/ja/index.html) · [한국어](https://mondiversi.github.io/mondiversi-gold/ko/index.html) · [Nederlands](https://mondiversi.github.io/mondiversi-gold/nl/index.html) · [Polski](https://mondiversi.github.io/mondiversi-gold/pl/index.html) · [Português](https://mondiversi.github.io/mondiversi-gold/pt/index.html) · [Русский](https://mondiversi.github.io/mondiversi-gold/ru/index.html) · [Kiswahili](https://mondiversi.github.io/mondiversi-gold/sw/index.html) · [Türkçe](https://mondiversi.github.io/mondiversi-gold/tr/index.html) · [简体中文](https://mondiversi.github.io/mondiversi-gold/zh/index.html)

## Run locally

From the repository root, use Python 3 to check the static files and start a local preview.

```sh
python scripts/check_site.py
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). The course uses plain HTML, CSS and JavaScript. No build step is required.

## Publishing

GitHub Pages publishes the root of [`gh-pages`](https://github.com/mondiversi/mondiversi-gold/tree/gh-pages). Each push to this branch updates the live course. Track the deployment under [Actions](https://github.com/mondiversi/mondiversi-gold/actions).

For changes made on `main`, check the course locally and publish the reviewed commit with a fast-forward push.

```sh
git switch main
git pull --ff-only
python scripts/check_site.py
git push origin main:gh-pages
```

If the branches have diverged, review and merge the changes before publishing. The `.nojekyll` file preserves the static layout. When moving the site, update canonical URLs, language alternates, social previews, sitemap entries and sharing links together.

Course by [Mondiversi](https://www.mondiversi.me/). Original contributors retain their respective rights.
