# Patterns

Screens and parts agents build often, each described once and built on the [foundations](../foundations/README.md) and [tokens](../tokens/tokens.css). Read the patterns that match your task after the foundation files; when no pattern matches, compose from the foundations.

| Pattern | For |
|---|---|
| [navigation.md](navigation.md) | The app shell: sidebar, tab bar, destinations in the top bar, the bar itself, back and breadcrumbs |
| [list-detail.md](list-detail.md) | Browsing a collection of text items and opening one: mail, notes, tasks, tickets |
| [tables-and-dashboards.md](tables-and-dashboards.md) | Data people compare across columns; a screen of numbers that answers one question |
| [forms.md](forms.md) | Fields, validation, buttons, and the sign-in family: sign in, sign up, reset, verification code |
| [settings.md](settings.md) | Account, notifications, sharing, data and preferences |
| [dialogs-and-sheets.md](dialogs-and-sheets.md) | Confirmation dialogs, sheets, popovers and menus: everything that appears above the screen |
| [states.md](states.md) | Empty, loading and error states; toasts, undo and banners |
| [onboarding.md](onboarding.md) | Welcome screen, a short setup flow, permissions, first hints, what's new |
| [landing-page.md](landing-page.md) | A page that presents a product |

Most screens use more than one: an admin screen is navigation + a table + states + a dialog. Read each one the screen touches. [states.md](states.md) applies to every screen.

Each pattern is tried by a fresh agent on a new product before it counts as done. Settings, list–detail and landing page were accepted in [trial 2](../research/04-patterns/trial-2.md). The other six were built correctly by fresh agents in [trial 3](../research/04-patterns/trial-3.md) and wait for the owner's votes on the round-5 board.

Each file follows the same order: **When** → **Anatomy** → **Rules** → **Narrow screens** → **States** → **Web translation** → **Don't** → **Related**.
