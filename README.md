# Arcade Rift

A browser-based arcade platform. Its first game, **Crawler Burst**, is a top-down snake survival arena against AI opponents.

**Grow. Survive. Dominate.**

**[Play it live](https://arcade-rift.onrender.com/)**

> Crawler Burst is single-player. All opponents are computer-controlled bots.

## Features

- Nine AI bots with four distinct personalities
- Three arena themes (grass, sand, space) that never repeat back to back
- Ten crawler colours and six hats, with a live preview
- Guided onboarding with a boost tutorial
- Live top-10 leaderboard, pause menu and end-of-round summary
- Touch joystick and boost button for phones
- Local gameplay event logging for later data analysis

## How to play

Eat food to grow. Avoid the arena wall and don't let your head hit another crawler. New crawlers have a short period of protection from body collisions.

| Action | Keyboard | Touch |
|---|---|---|
| Steer | WASD or arrow keys | Joystick |
| Boost | Space or Shift | Boost button |
| Pause | P or Esc | Pause button |

Boosting uses energy and, above the starting size, costs score and length.

## Tech stack

HTML5, CSS3, vanilla JavaScript and the Canvas API. There is no build step, framework or backend. Fonts load from Google Fonts.

## Run locally

```bash
git clone https://github.com/YOUR-USERNAME/arcade-rift.git
cd arcade-rift
python -m http.server 8000
```

Then open http://localhost:8000.

## Project structure

```
index.html            Page markup
css/
  style.css           Website
  game.css            Arena and HUD
  customization.css   Setup and menu screens
js/
  analytics.js        Local storage and event tracking
  environment.js      Arena themes
  player.js           Movement, growth and drawing
  bots.js             Bot AI
  collision.js        Collision detection
  leaderboard.js      Rankings
  customization.js    Colour and hat picker
  onboarding.js       First-time tutorial
  game.js             Game loop, food and game over
  navigation.js       Menu and search
  main.js             Keyboard and touch input
```

## Bot AI

About ten times a second, each bot compares 11 possible headings, balancing its goal against nearby crawlers and walls.

| Personality | Behaviour |
|---|---|
| Aggressive | Tries to cut off nearby crawlers |
| Defensive | Keeps a wider safety margin |
| Collector | Goes for nearby food |
| Opportunistic | Targets dropped food and vulnerable crawlers |

## Data collection

Events are stored only in the player's browser (`localStorage`, key `rift_events`, latest 1,000 records):

- `session_start`: username, colour, hat and theme
- `session_end`: score, duration, food, eliminations, boosts, rank and cause of death
- `bot_end`: personality, score, survival time, eliminations, behaviour and boosts

Each record has a timestamp and a pseudonymous player ID. To export, open **About → Show collected data** and copy the JSON into `events.json`.

### Loading into MySQL

```bash
pip install pandas sqlalchemy pymysql
```

```python
import json
import pandas as pd
from sqlalchemy import create_engine

with open("events.json") as f:
    df = pd.DataFrame(json.load(f))

# Store nested values as JSON text
df = df.apply(lambda col: col.map(lambda v: json.dumps(v) if isinstance(v, dict) else v))

engine = create_engine("******localhost/rift")
df.to_sql("events", engine, if_exists="append", index=False)
```

## Roadmap

- Backend for collecting gameplay data
- Player behaviour analysis and segmentation
- Score prediction and bot performance analysis
- More games
