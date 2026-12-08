# PSICY Tablet Pages

This repo runs the shop tablet pages for P.S. I Crepe You on GitHub Pages.

Every web address starts with `rodallegas123.github.io/menu/`.

**Please do not move, rename or delete any folder or file.** The tablets open these pages by their exact web address, so a moved or renamed file breaks the tablet link.

## Shared pages (used by more than one shop)

| Folder | What it shows | Who uses it | Web address |
|---|---|---|---|
| `drinks/` | Drink recipes, with drink search and cup size. Adding `?shop=galleria` to the address shows the Galleria version with a link back to the Galleria tablet. | Every shop | rodallegas123.github.io/menu/drinks/ |

## Shop pages

| Folder | What it shows | Shop / tablet | Web address |
|---|---|---|---|
| `prep/` | Prep tablet home: prep recipes, Prep Check, Staff Alert, Tidy Check, Team Tips, and a banner to Food Handler Cards. | Magnolia prep tablet | rodallegas123.github.io/menu/prep/ |
| `cards/` | Food Handler Cards: every employee's card and status in one place, ready for an inspector. Reads its settings from `cards/config.js` (Magnolia's Google Apps Script link). | Magnolia, opened from the prep tablet home | rodallegas123.github.io/menu/cards/ |
| `galleria/` | Galleria tablet home: prep recipes, Prep Check, Staff Alert, Team Tips, and a button to the shared drink recipes. | Galleria at Tyler tablet | rodallegas123.github.io/menu/galleria/ |
| `rancho/` | Rancho prep tablet home: prep recipes, Prep Check, Staff Alert, Team Tips, and a banner to Rancho's Food Handler Cards. | Rancho Cucamonga prep tablet | rodallegas123.github.io/menu/rancho/ |
| `rancho/cards/` | Rancho's own Food Handler Cards, kept separate from Magnolia so each shop only sees its own crew. Reads its settings from `rancho/cards/config.js`. | Rancho Cucamonga, opened from the Rancho tablet home | rodallegas123.github.io/menu/rancho/cards/ |

## Pages inside the shop folders

| File | What it does |
|---|---|
| `prep/team-tip.html`, `galleria/team-tip.html`, `rancho/team-tip.html` | Team Tips page for that shop, opened from its tablet home. The three copies are the same except for the back button wording. |
| `cards/config.js`, `rancho/cards/config.js` | Settings only: the Google Apps Script link and the shop name for each Food Handler Cards page. |

## Shortcuts (they only send you to another page)

| File | Sends you to |
|---|---|
| `galleria/drinks.html` | `drinks/?shop=galleria` (the Galleria version of drink recipes) |
| `rancho/drinks.html` | `drinks/` (the regular drink recipes) |

These keep older tablet bookmarks working. Nothing inside the site links to them, but a tablet may still be saved to them, so leave them in place.

## Maybe not used

These are flagged only. Nothing has been deleted.

| Folder / file | Why it is flagged |
|---|---|
| `savory/` | A full screen slideshow titled "PSICY Menu Board" with a single slide, "Savory Crepes". It was uploaded once in August 2026 and never updated, and no other page links to it. It may still be running on a TV or menu screen, so check before removing. |
| `prep/start.txt` | A text file that only contains the letter "A". No page reads it. It looks like a leftover test file. |
| `rancho/drinks.html` | A shortcut nothing links to. The Rancho tablet home has no drinks button, so it is only useful if a Rancho tablet was bookmarked to it. |
| `galleria/drinks.html` | A shortcut nothing links to. The Galleria tablet home links straight to `drinks/?shop=galleria` instead. Only useful if a tablet was bookmarked to it. |

## English and Spanish

| File | What it does |
|---|---|
| `lang/lang.js` | The English and Español button on the drink recipes and the three prep recipe pages. The choice stays on that tablet until someone switches back. |
| `lang/recipes-es.js` | The Spanish wording for every drink and prep recipe, matched to the English text. A recipe line with no Spanish yet shows in English. When a recipe is added or its wording changes, add its Spanish here too. |

Prep Check, Staff Alert, Tidy Check, Team Tips and Food Handler Cards stay in English.
