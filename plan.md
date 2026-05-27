# Banana Ball PWA — Remaining TODO

## Bugs to verify
- [ ] Smoke test full game flow: home → setup → pitcher select → play → zone picker → trick play → inning result → final
- [ ] Verify AI batting flow: player pitches (zone picker appears), AI swings automatically
- [ ] Verify Pro mode count display updates correctly
- [ ] Verify no double popups after zone reveal (foul/strikeout should not re-show dice)
- [ ] Verify 2P blind handoff overlay appears between pitcher pick and batter pick

---

## Future (v3)
- [ ] **Pitcher change between innings** — currently just shows Rule #11 note; add actual UI to swap pitchers from the inning result screen
- [ ] **Per-pitcher delivery accuracy modifier** — CL pitchers should have better accuracy (1–5 on target vs 1–4)
- [ ] **Signature player trick play bonuses** — e.g., DR Meadows gets Hard→Medium on Barehand Catch
- [ ] **Fan Challenge (Rule #12)** — re-rolls the trick play confirmation; shows overturn/stand result
- [ ] **Runner path animation** — enhance multi-runner CSS transition sequencing
- [ ] **GitHub Pages deploy**
- [ ] **`node_modules/` gitignore**

---

## DESIGN REFERENCE

### Pitch/hit Zone Grid

```
[ BALL IN ] [ HI ][ HM ][ HO ] [ BALL OUT ]
            [ MI ][ MM ][ MO ]
            [ LI ][ LM ][ LO ]
```

### Result Table
| Accuracy | Action | Roll → Outcome |
|----------|--------|---------------|
| Exact (0 away) | Swing | 1=Foul · 2–3=Single · 4=Double · 5=Triple · 6=🍌BB |
| 1 zone away | Swing | 1–2=K · 3=Trick Play · 4=Foul · 5=Single · 6=Double |
| 2+ zones away | Swing | 1–2=K · 3–4=Trick Play · 5=Foul · 6=Blooper Single |
| Ball zone | Take | Quick=Ball-Four Sprint · Pro=+1 Ball |
| Strike zone | Take | Quick=K · Pro=+1 Strike |
| Ball zone | Swing | 1–4=K · 5=Trick Play · 6=Foul |

### Delivery Accuracy Roll
- 1–4: pitch hits target zone exactly
- 5: pitch drifts one zone (random adjacent)
- 6: wild pitch → random ball zone; triggers Steal First opportunity

### Trick Play Difficulty
- 🟢 Easy (Fan Hand-Off): Roll ≥2
- 🟡 Medium (Tip Drill, Under-leg Throw, Bounce Throw, etc.): Roll ≥3
- 🔴 Hard (Backflip, Barehand, Tornado, Wall Bounce, Hat Catch, etc.): Roll ≥4
- 🟣 Very Hard (Jersey Catch, Bat Flip Relay): Roll ≥5
