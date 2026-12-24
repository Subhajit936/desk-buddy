# Desk Buddy

**A little pixel Claude that lives above your message box, acts out what Claude is doing, and shows how much of your limits you have left.**

For the Code tab of the Claude desktop app. Free, open source, and it sends nothing anywhere.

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

The thirteenth is waiting for you: he strolls about, waves, hops and sits down. In December and January he has a snowman, falling snow and a Santa hat.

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
- **Click the snowman** and his hat pops off.

## Install

**In the desktop app:** click **+** next to the message box, choose **Plugins**, then **Add marketplace**. Enter `Subhajit936/desk-buddy`, then add the plugin.

**In a Claude Code terminal session:**

```
/plugin install desk-buddy --marketplace Subhajit936/desk-buddy
```

Answer `y` to add the marketplace, then choose the user scope.

**From a shell:**

```
claude plugin install desk-buddy --marketplace Subhajit936/desk-buddy
```

Then start a new session in the Code tab. If he doesn't show up, update the Claude app and restart it.

To see an action whenever you like, type `/desk-buddy surf`, or use: `idle`, `think`, `read`, `write`, `run`, `search`, `crew`, `juggle`, `ask`, `done`, `oops`, `sleep`.

## Good to know

- **Where it works:** the full version is for the desktop app's Code tab. VS Code and the mobile app get a simpler animated picture with no bars or mouse play. It draws nothing in a terminal.
- **Privacy:** it makes no web requests. The numbers come from Claude Code itself, on your computer.
- **Your work:** it only watches which tool is running. It never changes or blocks what Claude does.
- **Reduced motion:** if your system asks for less motion, he stays still.
- **Tested with** Claude Code 2.1.357 on Windows.

## For developers

| File | What's in it |
|---|---|
| `hooks/register.tsx` | Which tool triggers which action, and the usage bars |
| `hooks/pet.tsx` | Drawing |
| `hooks/world.ts` | Movement, physics, scenery and the mouse |
| `hooks/art.ts` | The pixel art, as plain text |
| `hooks/meters.ts` | The numbers behind the bars |

Run the checks from the project folder:

```
claude plugin validate .
claude plugin test .
```

Ideas and pull requests are welcome.

## License

[MIT](LICENSE). A fan-made project, not affiliated with or endorsed by Anthropic. The pictures above were recorded from the mod's own drawing code with sample usage numbers.

Prepared by Sam
