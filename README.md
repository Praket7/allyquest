# Ally Quest

**A K12Allergies adventure game about food allergy awareness, friendship, and inclusion.**

[Play Ally Quest](https://allyquest.netlify.app) · [How the game works](#the-adventure) · [Development](#development) · [Release qualification](#release-qualification)

![Ally Quest title screen](docs/gameplay/title-screen.jpg)

## Why Ally Quest exists

A class party, a lunch table, or an afternoon at a friend's house can feel very different to a child with food allergies. Even when everyone means well, a friend may be left out because no one knows how to include them safely. Ally Quest was built for K12Allergies to help children understand those situations and learn what they can do about them.

Rather than reading a lesson and answering a quiz, players explore a neighborhood, get to know its residents, and work through problems alongside their friends. They can investigate an ingredient label, help arrange an inclusive activity, notice a change in a recipe, or ask a trusted adult for help. The purpose is to make those decisions feel familiar before children encounter similar situations outside the game.

## The adventure

| 12 connected worlds | 300 adventures | 15 playable characters |
| :---: | :---: | :---: |

The campaign begins on Welcome Street and gradually opens schools, markets, parks, art studios, and other community spaces. Each completed adventure contributes to the journey. Players can explore outdoors, enter buildings, talk to characters, interact with objects, and build their clubhouse as they progress.

<table>
<tr>
<td width="50%"><img src="docs/gameplay/world-map.jpg" alt="Illustrated world journey map"><br><strong>Explore the neighborhood</strong></td>
<td width="50%"><img src="docs/gameplay/outdoor-adventure.jpg" alt="Outdoor library adventure"><br><strong>Discover an adventure</strong></td>
</tr>
<tr>
<td><img src="docs/gameplay/indoor-exploration.jpg" alt="Walkable indoor room with characters and objects"><br><strong>Work alongside friends</strong></td>
<td><img src="docs/gameplay/ingredient-inspection.jpg" alt="In-game recipe ingredient investigation"><br><strong>Investigate ingredient information</strong></td>
</tr>
</table>

The screenshots show the actual game captured during browser verification of the currently published build. Some scenes were reached using isolated test setup; the images are not design mockups.

### Learning through play

- Read ingredient information and recognize when information is missing or has changed.
- Explore how cross-contact can occur and practice appropriate separation and hygiene.
- Make activities welcoming to friends with different needs and preferences.
- Seek help from responsible adults, especially when a possible allergic reaction is involved.

Children play as allies, not medical decision-makers. The game does not authorize a food choice or replace a child's individual allergy or emergency plan.

## Playing the game

Open [allyquest.netlify.app](https://allyquest.netlify.app) in a browser. No account is required. Progress is stored on the device, and Settings includes backup and recovery tools. Keep a backup before switching browsers or devices.

The game supports keyboard and pointer input on desktop, with adaptive touch controls and optional directional buttons in the published build.

<p align="center">
<img src="docs/gameplay/mobile-play.jpg" width="240" alt="Portrait mobile gameplay with touch controls">
</p>

## Development

Ally Quest is a browser game built with JavaScript, HTML, CSS and Canvas, with Python and Node.js used for content compilation, deterministic assembly and testing. The runtime does not require a server-side game service.

Clone the repository, then use Python 3.12 and Node.js 22:

```sh
git clone https://github.com/Praket7/allyquest.git
cd allyquest
python scripts/build-game.py
python scripts/check-game.py
```

Open `public/index.html` after building. The default branch and published release may differ while changes are under review; the current published source is identified in [the development guide](docs/development.md).

| Area | Location |
| --- | --- |
| Editable game and campaign | [Source](stage16/Source/) |
| Build and verification entry points | [Scripts](scripts/) |
| Architecture, controls and testing | [Development guide](docs/development.md) |
| Living Worlds and gameplay screenshots | [Environment gallery and design](docs/living-worlds.md) |
| Learning scope and release criteria | [Educational safety](docs/educational-safety.md) |
| Actual gameplay captures | [Gallery](docs/gameplay/) |

The older engineering milestones are retained for reproducibility. Do not edit generated HTML as the primary source or change existing save keys.

## Release qualification

The hosted game is a public development preview. Automated gameplay, progression, accessibility-related and cross-browser tests have been run on the published revision. Independent clinical and educational review, supervised child usability evaluation, physical-device testing and asset rights review remain release gates. Automated tests do not establish medical approval or educational effectiveness.

[Report a reproducible issue](https://github.com/Praket7/allyquest/issues) with the adventure, browser, device and steps to reproduce. Please do not include children's names, health records or other personal information.
