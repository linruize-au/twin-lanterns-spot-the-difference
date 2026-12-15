# Twin Lanterns — Spot the Difference 双灯找不同

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/linruize-au/twin-lanterns-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/linruize-au/twin-lanterns-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

An original, complete spot-the-difference game that plays **fully offline** in a desktop browser. No network requests, no dependencies, no build step.

一款原创完整的找不同游戏，在桌面浏览器中**完全离线**运行。无网络请求、无依赖、无需构建。

## Play 玩法

Open `game/index.html` in Chrome (double-click works). Two near-identical pictures sit side by side; click a difference in either picture. Found differences get a golden ring on both pictures, and the counter shows how many remain.

用 Chrome 打开 `game/index.html`（双击即可）。两幅几乎相同的图并排显示，点击任意一幅图中的不同之处即可。找到的不同会在两幅图上同时圈出金环，计数器显示还剩几个。

- 3 hand-drawn SVG scenes, 7 differences each: Harbor Dawn, Kitchen Morning, Lantern Lane
  3 个手绘 SVG 场景，每关 7 处不同：港口清晨、厨房早晨、灯笼小巷
- Timer, score (+100 per find, −15 per miss, time bonus), 3 hints per level
  计时、计分（找对 +100、点错 −15、时间奖励），每关 3 次提示
- Mouse + keyboard (`1/2/3` levels, `H` hint, `R` restart)
  鼠标 + 键盘（`1/2/3` 选关、`H` 提示、`R` 重开）
- Bilingual English/Chinese UI 中英双语界面

## Files 文件

- `game/index.html` — the whole game (HTML/CSS/JS/SVG in one file) 完整游戏（单文件）
- `screenshots/` — real renders of the game 游戏真实截图
- `main.ts` — Node 22 entry that verifies the game files exist (optional)
  Node 22 入口，校验游戏文件存在（可选）

## License 许可

MIT
