# Desk Buddy

**A little pixel Claude that lives above your message box, acts out what Claude is doing, and shows how much of your limits you have left.**

New: pick [one of four other characters](#pick-your-character) instead.

For the Claude desktop app, VS Code, and Claude Code in the browser. Free, open source, and it sends nothing anywhere.

![Desk Buddy acting out Claude's work: waiting, thinking, reading, writing code, running commands, searching, browsing, using apps and finishing](docs/tour.gif)

## Why you'd want it

The desktop app greets you with a charming little character, and then he disappears as soon as you start working. Desk Buddy keeps him around and gives him a job.

- **See what Claude is doing at a glance.** Reading, typing, searching and browsing each look different, so you can tell from across the room.
- **Know when it's your turn.** Fireworks mean Claude has finished. A question mark sign means it needs an answer from you.
- **Don't get caught out by limits.** Your 5-hour limit, weekly limit and context are always on screen, so you can plan a big task before you run out halfway.
- **Make long waits more fun.** Click him, drag him, throw him across the screen.

## When it helps most

| If you... | Desk Buddy... |
|---|---|
| Give Claude long tasks and look away | Shows from a glance whether it's still working, done or stuck |
| Often hit the 5-hour or weekly limit | Shows how much is used and when it resets |
| Have long chats | Shows how full the context is and how much more fits before it compacts |
| Keep several sessions open side by side | Gives each one its own character, so you can see which has finished |

## What he does

![Twelve of his actions: thinking, reading, writing, running, searching, browsing, helper agents, apps, asking, finished, error and asleep](docs/actions.png)

The thirteenth is waiting for you: he strolls about, waves, hops and sits down. With the scenery off, in December and January he has a snowman, falling snow and a Santa hat. When helper agents are at work, there is one small Claude for each, up to fifteen.

## Pick your character

![Momo, Disco, Kaku and Oops, each at work in a different place](docs/characters.gif)

The little Claude is there from the start. To switch, type one of these into the message box and press Enter:

| Type | Who comes | Good to know |
|---|---|---|
| `/desk-buddy pet momo` | **Momo**, a chubby dumpling | Cartwheels from place to place |
| `/desk-buddy pet disco` | **Disco**, with big hair and headphones | Gets around on roller skates |
| `/desk-buddy pet kaku` | **Kaku**, in a woolly cap | Never far from his tea |
| `/desk-buddy pet oops` | **Oops**, a wizard | Keeps losing his hat |
| `/desk-buddy pet claude` | **The little Claude** | Brings him back |

- **It's remembered.** New chats start with the character you picked. Chats that are already open stay as they are.
- **Only for this chat?** Add `here`: `/desk-buddy pet momo here`.
- **Forgot the names?** `/desk-buddy pet` lists them.

All four act out everything Claude does, live in all nine places, and can be clicked, dragged and thrown. For now the outfits belong to the little Claude, and the others show up to three small helpers.

> **Coming soon: custom characters.** You'll be able to bring a character of your own.

## Nine places to be

![A trip through all nine places, each sweeping in over the last while he changes outfit](docs/places.gif)

He dresses for wherever he is: sunglasses on the beach, a diving mask under the sea, a captain's cap and a boat, a hat and backpack in the mountains, a head wrap and a camel in the desert, a scarf and ski goggles in the snow, a parka at the North Pole and a penguin hat at the South Pole. Umbrellas come out when it rains. The outfit stays on while he works:

![Writing, searching, surfing, juggling and celebrating on the beach in sunglasses, at the North Pole in a parka and in the desert in a head wrap](docs/outfits.gif)

The first time you see him, he asks where he should live. Click a place to try it, then press **Stay here**, or **Keep changing** to visit all nine, an hour each. Until you answer, he keeps changing.

![The question above the message box: nine places to click, with the North Pole and then the desert shown live, and the buttons Stay here and Keep changing](docs/choose.png)

Each place has its own morning, day, evening and night, fifteen minutes each, with rain and storms now and then:

![The meadow, mountains and desert going through morning, day, evening, night, rain and a storm](docs/day-and-weather.gif)

| Type | To |
|---|---|
| `/desk-buddy choose` | Pick by clicking again |
| `/desk-buddy place beach` | Go somewhere: `meadow`, `beach`, `sea`, `open` (open sea), `mountains`, `desert`, `snowy`, `north`, `south` |
| `/desk-buddy place mix` | Visit all nine in turn, an hour each |
| `/desk-buddy place off` | Have just him, with no scenery |
| `/desk-buddy time clock` | Follow the time on your computer. Or keep it at `morning`, `day`, `evening` or `night`; `own` goes back to the place's own day |
| `/desk-buddy weather rain` | Keep one kind of weather: `clear`, `rain` or `storm`; `auto` lets it change |

Your choice is remembered. Add `here` at the end to change this chat only.

## Your limits, always in view

![Hovering over the 5-hour bar shows 42% used, 58% left, resets in 2h 13m](docs/hover.png)

Hover over a bar for the details.

| Bar | Shows |
|---|---|
| **5h** | How much of your 5-hour limit is used, and when it resets |
| **Ctx** | How full the context is, and how much more fits before it compacts |
| **Week** | How much of your weekly limit is used, and when it resets |

Bars turn amber at 70% and red at 90%. They show `--` until Claude's first reply. If your account has no plan limits, you only see the context bar.

## Play with him

![His eyes follow the cursor, he hops when clicked, dangles when dragged, flies when thrown, and runs to an empty spot you click](docs/play.gif)

- **Move your cursor** and his eyes follow it.
- **Click him** and he hops. Five quick clicks make him dizzy.
- **Drag him** and he dangles. **Throw him** and he bounces.
- **Click an empty spot** and he runs over and waves.
- **Click the snowman** and his hat pops off (December and January, scenery off).

## Where he works

| Where | What you get |
|---|---|
| **Claude desktop app**, Code tab | Everything: live character, usage bars with hover details, mouse play |
| **VS Code**, Claude Code extension 2.1.299 or later | The same character and movement at 30 frames a second, usage bars, and **Pet** and **Feed** buttons in place of the mouse |
| **Browser**, cloud sessions at claude.ai/code | The same as VS Code. Add him to your Claude account's plugins first |
| **Browser**, viewing a session that runs on your own computer | Nothing: the page doesn't draw add-ons there |
| **Phone app** | Built, not tested yet |
| **Terminal** | Nothing |

In VS Code:

![Six actions in the VS Code panel: writing, running, surfing, celebrating, asking and being fed](docs/vscode.png)

In a browser cloud session:

![Surfing above the message box in a browser, with usage bars and the Pet and Feed buttons](docs/browser.png)

## Install

**In the desktop app:** click **+** next to the message box, choose **Plugins**, then **Add marketplace**. Enter `Subhajit936/desk-buddy`, then add the plugin.

**In a Claude Code terminal session:**

```
/plugin install desk-buddy --marketplace Subhajit936/desk-buddy
```

Answer `y` to add the marketplace, then choose the user scope.

**In VS Code:** type `/plugins` in the Claude panel, add the marketplace `Subhajit936/desk-buddy`, then install desk-buddy.

**From a shell:**

```
claude plugin install desk-buddy --marketplace Subhajit936/desk-buddy
```

Then start a new session. If he doesn't show up, update the Claude app and restart it.

**Already have him?** Get the new version with:

```
claude plugin marketplace update desk-buddy-marketplace
claude plugin update desk-buddy@desk-buddy-marketplace
```

To see an action whenever you like, type `/desk-buddy surf`, or use: `idle`, `think`, `read`, `write`, `run`, `search`, `crew`, `juggle`, `ask`, `done`, `oops`, `sleep`.

## Good to know

- **Privacy:** it makes no web requests. The numbers come from Claude Code itself, on your computer.
- **Your work:** it only watches which tool is running. It never changes or blocks what Claude does.
- **Reduced motion:** if your system asks for less motion, he stays still.
- **Tested with** Claude Code 2.1.357 and the VS Code extension 2.1.332 on Windows. Trying it on another setup? [This five-minute checklist](TESTING.md) helps a lot.

## For developers

| File | What's in it |
|---|---|
| `hooks/register.tsx` | Which tool triggers which action, and the usage bars |
| `hooks/paint.ts` | Draws one moment, for every app |
| `hooks/pet.tsx` | The live version, for the desktop app |
| `hooks/film.ts` | Records the same movement as short clips, for VS Code and browsers |
| `hooks/world.ts` | Movement, physics, scenery and the mouse |
| `hooks/art.ts` | The pixel art, as plain text |
| `hooks/meters.ts` | The numbers behind the bars |
| `hooks/worlds/assets/` | Every place, animal, prop, outfit and kind of weather, one file each |
| `hooks/worlds/stage.mjs` | Sets up one moment of a place, and dresses him for it |
| `hooks/compose.ts` | Puts the scenery, him and the weather in the right order |
| `hooks/scenery.tsx` | The live scenery behind him, for the desktop app |
| `hooks/clip.ts` | The same scenery as part of a clip |
| `hooks/pets/` | The four other characters: their drawings, how they move, and their clips |
| `hooks/mend.ts`, `hooks/pace.ts` | Bring a drawing back if the app takes it down, and draw less on a busy computer |
| `hooks/when.ts` | Which place, hour and weather it is, from the clock alone |

Run the checks from the project folder:

```
claude plugin validate .
claude plugin test .
```

Ideas and pull requests are welcome.

## License

[MIT](LICENSE). A fan-made project, not affiliated with or endorsed by Anthropic. The VS Code and browser pictures are screenshots; the others were recorded from the mod's own drawing code with sample usage numbers.

Prepared by Sam
