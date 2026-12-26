# Arcade Rift
Run: `python -m http.server 8000` in this folder, then open http://localhost:8000.

Files: index.html (markup); css/ (site, game HUD, setup screens); js/analytics (storage, events), environment (themes), player (movement, drawing, hats), bots (AI), collision, leaderboard, customization, onboarding, game (loop, food, game over), navigation, main (input). Art is drawn in code, so there is no assets folder.

Bots: ten times a second each scores 11 headings by goal alignment minus danger (bodies, walls). Aggressive cuts off nearby heads; defensive keeps a wider margin; collector takes nearest food; opportunistic favours dropped food and small or wall-pinned crawlers.

Themes: random pick excluding the previous one (saved as rift_theme).
Customisation: localStorage key rift_prefs.
Events: rift_events holds the last 1000 session_start, session_end and bot_end records. View them under About.

Python and MySQL later: copy the JSON into events.json, then `df = pandas.json_normalize(json.load(open('events.json')))`. Turn dict columns into JSON text and write with `df.to_sql('events', sqlalchemy.create_engine('mysql+pymysql://user:pass@localhost/rift'))`. A backend would accept the same objects by POST from R.track.
