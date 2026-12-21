# Online-Detektive: Sicher im Internet

An interactive fake-news page that teaches children aged 6–10 to spot online scams.

Created for the "Online-Detektive" workshop in the Digital Citizenship series at ReDI School Berlin. The page is in German.

![The Blockwelt-News training page with some clues revealed](images/screenshot.png)


## How it works

The page imitates a sensational news blog, "Blockwelt-News", which claims that a popular game will be deleted tomorrow. It hides **15 warning signs**. The children call out what looks wrong, the facilitator clicks on it, and a numbered explanation appears.

| Topic | What children learn to notice |
| --- | --- |
| Web address | A look-alike domain (`bl0ckwelt` with a zero), and why a padlock does not mean "safe" |
| Phishing | A form asking for their password |
| Pressure | Capital letters, a countdown and a chain message |
| Sources | No real author, an old date, a "friend of my cousin" as the source, no legal notice |
| Scams and malware | Fake prizes and a "free coins" download |
| Manipulation | Fake likes, copied comments and a cookie banner with no "reject" option |

## Please visit the site:

https://ivonnebenitesrodriguez.github.io/online-detective/


## Facilitator controls

- **Alle zeigen**: reveal every clue
- **Lösungen einblenden**: show or hide the answer list
- **Neu starten**: reset for the next group

Clues can also be opened with the keyboard (Tab, then Enter or Space).

## Run it

Download the repository and open `index.html` in a browser. There is nothing to install.

## Built with

HTML, CSS and plain JavaScript, with no frameworks. Fonts load from Google Fonts.

```
index.html          page structure
css/style.css       layout and styles
js/script.js        clues, counter, answer list and countdown
images/             screenshot
```

## Safe by design

The site, the game "Blockwelt" and all names are invented. The login fields are read-only, and the page does not store or send anything typed or clicked. The download and prize buttons do nothing except reveal a clue.


## About the author 🙋

Created by Ivonne Benites for Digital Citizenship series (July 2026). 

Portfolio: [ivonnebenitesrodriguez.github.io](https://ivonnebenitesrodriguez.github.io/my_portfolio_2026/)

License: MIT, see [LICENSE](LICENSE).