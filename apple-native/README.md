# apple-native

Guidance for apps built **only for Apple platforms** (iOS, iPadOS, macOS, watchOS, visionOS) with native frameworks: SwiftUI first, UIKit and AppKit where they differ. Use it when the project you are working on is one of these; you can tell from its code and configuration (e.g. an Xcode project with no web or Android target).

Everything outside this folder is general AISloop guidance for any project, web and cross-platform included. A web or cross-platform project that should look like Apple never reads this folder.

## The idea

On Apple platforms the system already is the design language. The rest of AISloop rebuilds Apple's proportions and behaviour in web terms because the web has none of them. A native app has all of them for free: system components, text styles, semantic colours, materials and SF Symbols. Use those. Do not re-create AISloop's web tokens by hand in Swift.

- **Standard component first.** `Form`, `List`, `NavigationSplitView`, `TabView`, `.sheet`, `.alert`, `Table`. They follow text size, contrast, transparency, motion and input settings, and they take each new system look (Liquid Glass included) when the app is rebuilt with a new SDK.
- **A custom value is the exception** and needs a reason you can name: a brand accent, a product-specific illustration, a chart. Write the reason into the project's `DESIGN.md`.
- **Quality is the same test.** An app made of stock components can still be slop: generic copy, placeholder content, six settings nobody needs, unchecked dark mode.

## What carries over, and what doesn't

| Carries over unchanged | Replaced by the system |
|---|---|
| [`preferences.md`](../preferences.md): the owner's taste wins here too | `tokens/tokens.css`, the Tailwind preset, every CSS rule |
| The two registers. A native app is almost all app UI; a welcome screen may borrow one large title and one real image | The type scale: use text styles and Dynamic Type |
| The slop test and the rest of [`checklist.md`](../checklist.md), read with "device or simulator" for "browser" | Colour values: use semantic colours and the asset catalogue |
| The content and behaviour rules of every [pattern](../patterns/README.md): few settings and good defaults, changes apply at once, one accent per view, persistent selection, Cancel and Done on a sheet, a destructive button that names its action, undo over confirmation, specific copy, real content | The Phosphor icon set: use SF Symbols (allowed here, and only here) |
| The one project choice that still exists natively: amount of colour (plain, or meaningful colour on small elements) | The 700 and 1000px breakpoints: use size classes; the split view and tab view adapt by themselves |
| Accessibility targets: 4.5:1 text contrast, 44pt hit regions, labels on icon-only controls | Density presets: the platform sets density (iOS roomy, macOS dense); `controlSize(_:)` for a compact panel |
| | The dark ladder, glass tints, radii, shadows and motion tokens: system backgrounds, materials, container shapes and transitions |

Three web rules flip on native, because the reason behind them is gone:

- **The accent.** The web accent is a deeper blue so white text passes 4.5:1. Natively, use the system accent, or one `AccentColor` set in the asset catalogue. Details in [swiftui.md](swiftui.md#colour).
- **Switches.** On the web a switch that is on uses the accent. Natively, leave `Toggle` as the system draws it.
- **The dark base.** The web base is dark grey by the owner's vote. Natively, use the system background colours; overriding them breaks elevation and materials.

## Files

| File | What's inside |
|---|---|
| [swiftui.md](swiftui.md) | Each foundation and each pattern translated: the AISloop rule, the native API that carries it, and what agents get wrong. UIKit and AppKit equivalents at the end |

## How to work

1. Read [`AGENTS.md`](../AGENTS.md) and [`preferences.md`](../preferences.md) as for any project, then this folder instead of `tokens/` and the CSS parts of the foundations.
2. Read the pattern that matches the screen for its content and behaviour rules, then its row in [swiftui.md](swiftui.md#patterns) for the container.
3. Check every API against the project's deployment target. swiftui.md gives the minimum OS wherever it is newer than iOS 17 or macOS 14.
4. Before calling it done: light and dark, the largest accessibility text size, Increase Contrast, Reduce Transparency, Reduce Motion, VoiceOver, the smallest phone and a wide window. Then the slop test.

## Sources

API names and availability come from Apple's public developer documentation, read on 2026-12-04; design guidance from the [HIG digest](../research/hig-digest/README.md). No Apple assets are stored here, and Apple Design Resources were not used (D-003, D-008).
