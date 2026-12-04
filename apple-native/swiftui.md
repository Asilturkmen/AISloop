# SwiftUI translation

## When

A screen in an app built only for Apple platforms. Each table gives the AISloop rule, the native API that carries it, and the mistake to avoid. Read the matching [foundation](../foundations/README.md) or [pattern](../patterns/README.md) for the reasoning; read this file for the code.

A version in brackets is the minimum OS Apple's documentation gives, shown wherever it is newer than iOS 17 or macOS 14. Check it against the project's deployment target before using the API.

## Rules

### Start from the system

- Use the standard container for the job (the [patterns](#patterns) table). Style it with its own style modifiers (`listStyle(_:)`, `formStyle(_:)`, `pickerStyle(_:)`, `buttonStyle(_:)`), not with stacks, backgrounds and overlays that imitate it.
- No literal colour, font size or corner radius where a system value exists. A literal is a decision; write the reason next to it.
- Decide layout from the size class (`horizontalSizeClass`), never from the device or orientation.
- Build with the current SDK. Standard bars, sheets, popovers and controls take the current system material by themselves.

### Typography

| AISloop | Native |
|---|---|
| `--text-large-title` · `--text-title-1` · `--text-title-2` · `--text-title-3` | `.font(.largeTitle)` · `.title` · `.title2` · `.title3` |
| `--text-headline` · `--text-body` · `--text-callout` · `--text-subheadline` | `.headline` · `.body` · `.callout` · `.subheadline` |
| `--text-footnote` · `--text-caption-1` · `--text-caption-2` | `.footnote` · `.caption` · `.caption2` |
| Emphasized weight | `.bold()` or `.fontWeight(.semibold)` on the same text style, never a new size |
| rem sizes that follow the browser setting | Text styles follow Dynamic Type by themselves (iOS, iPadOS). macOS has no Dynamic Type; its text styles are fixed |
| A custom size beside text (an avatar, an icon box) | `@ScaledMetric`, so it grows with the text |
| Tabular numbers | `.monospacedDigit()` |
| A brand font | `Font.custom(_:size:relativeTo:)`, so it still scales with a text style |
| The display scale | No equivalent. A welcome screen uses `.largeTitle`; nothing in an app is set at 88pt |

- Tracking and leading come with the text style. Don't set them.
- At accessibility sizes a row that no longer fits changes layout: check `dynamicTypeSize.isAccessibilitySize` and switch `HStackLayout` to `VStackLayout` through `AnyLayout`, or let `ViewThatFits` choose. Don't cap the size with `dynamicTypeSize(_:)` to save a layout.

### Colour

| AISloop | Native |
|---|---|
| `--color-label` … `--color-label-quaternary` | `.foregroundStyle(.primary)`, `.secondary`, `.tertiary`, `.quaternary` |
| `--color-bg`, `--color-bg-grouped`, `--color-bg-grouped-item` | A grouped `List` or `Form` draws them. For a custom surface: the `.background` shape style, or `Color(uiColor: .systemGroupedBackground)` and `.secondarySystemGroupedBackground` |
| `--color-separator` | `Divider()`, and the separators lists draw |
| `--color-accent`, `--color-accent-text` | `.tint` as a shape style, `Color.accentColor`, `.tint(_:)` on a subtree |
| Meaningful colours | `Color.red`, `.orange`, `.green` … They change with appearance and contrast setting |
| Destructive | `Button("Delete note", role: .destructive) { … }`. The system colours it |

- **Accent.** Default: the system accent. On macOS that is the person's own choice in System Settings; respect it. A project with a brand colour sets it once, as the `AccentColor` colour set in the asset catalogue, with four values: Any, Dark, and the High Contrast variant of each. No per-view tint to restyle the app. AISloop's deeper web blue (`#0a6ee8` light, `#0070ee` dark, `#0259c2` light high contrast) goes into that colour set only when the app has to match a web product built on AISloop.
- One accent per view still holds: the prominent button (`.buttonStyle(.borderedProminent)`) appears once on a screen.
- System colours are fills. As small text several fall below 4.5:1 on a light background (Apple's light blue is 3.5:1 on white): measure, or keep the colour on a dot or icon next to a `.primary` label.
- Colour is never the only signal. Check with `accessibilityDifferentiateWithoutColor`.

### Dark mode

- The app follows the system. Don't call `preferredColorScheme(_:)` unless the brief asks for an override.
- Every custom colour is a colour set with a dark value and High Contrast values. An image drawn for light backgrounds gets a dark variant in the asset catalogue.
- Layers: use the system background colours and let sheets and popovers take their own elevated surface. Don't rebuild the web ladder in hex.

### Layout and spacing

| AISloop | Native |
|---|---|
| Spacing scale and `--gutter` | `.padding()` with no number gives the platform default; `scenePadding(_:)` for the edge of a scene; `contentMargins(_:_:for:)` for scrollable content |
| Breakpoints at 700 and 1000px | `horizontalSizeClass` (compact or regular). `NavigationSplitView`, `TabView` and `Table` adapt by themselves |
| Density presets | The platform. `controlSize(_:)` for a deliberately small panel such as an inspector |
| A bar fixed to an edge | `safeAreaInset(edge:alignment:spacing:content:)`, so content scrolls under it and keeps its insets |
| `--hit-min` | 44 × 44pt hit region on iOS and iPadOS. Enlarge a small control with `.frame(minWidth: 44, minHeight: 44)` and `contentShape(_:)` |

### Radii

- System containers bring their own corners. For a custom shape inside one, `ContainerRelativeShape` follows the container; `ConcentricRectangle` (iOS 26, macOS 26) computes each corner from the container's, which is the concentric rule done for you.
- Otherwise `RoundedRectangle(cornerRadius:style:)` with `.continuous`, or `Capsule`. The web rule against squircle libraries doesn't apply: here the continuous corner is the real one.
- Button shape: `buttonBorderShape(_:)`, not a clipped background.

### Materials

| AISloop | Native |
|---|---|
| Glass on chrome only | Standard bars, tab bars, sidebars, sheets, popovers and controls adopt Liquid Glass by themselves when the app is built with the iOS 26 or macOS 26 SDK or later. No code |
| A custom floating control | `glassEffect(_:in:)` (iOS 26, macOS 26), sparingly; several of them inside a `GlassEffectContainer`. Buttons: `.buttonStyle(.glass)` or `.glassProminent` (iOS 26, macOS 26) |
| Structure inside content, a caption over a photo | A standard material as a background: `.regularMaterial`, `.thinMaterial`. Thicker under text |
| Bar separation | The scroll edge effect that system bars apply; `scrollEdgeEffectStyle(_:for:)` (iOS 26, macOS 26) for a custom bar |
| Opaque fallbacks | Standard components adapt to Reduce Transparency and Increase Contrast. For custom glass read `accessibilityReduceTransparency` |

- Never `glassEffect` on rows, cards or the page: glass stays out of the content layer.
- Remove custom bar backgrounds; they sit on top of the system material and hide the scroll edge effect.

### Motion

- Navigation pushes, sheets, popovers and menus keep their system transitions. Don't replace them.
- Your own changes: `withAnimation` or `animation(_:value:)` with `.default`, `.smooth` or `.snappy`. Not `.bouncy`: nothing you add bounces.
- Read `accessibilityReduceMotion`; when it is on, replace movement with `.transition(.opacity)`.
- `sensoryFeedback(_:trigger:)` confirms an action without a banner. Use it for results, not for every tap.

### Icons

| AISloop | Native |
|---|---|
| Phosphor `regular` | `Image(systemName:)` or `Label(_:systemImage:)`, outline by default; weight follows the font |
| `fill` for the selected item | `symbolVariant(.fill)`. Tab bars and swipe actions apply fill by themselves, so name the plain symbol (`folder`, not `folder.fill`) |
| `duotone` | `symbolRenderingMode(.hierarchical)` |
| Icon sizes | `imageScale(_:)`, relative to the text beside it |
| Icon-only control with a name | `Label` with `labelStyle(.iconOnly)`: the title stays for VoiceOver |
| Standard actions | Apple's standard symbol names (`square.and.arrow.up` for share, `ellipsis` for more, `trash` …): table 3.1 of the [HIG digest](../research/hig-digest/icons-and-symbols.md) |

### Accessibility

- Dynamic Type to the largest accessibility size without clipped or overlapping text.
- Increase Contrast: High Contrast colour values, and `colorSchemeContrast` for anything drawn by hand. Bold Text: `legibilityWeight`.
- VoiceOver: `accessibilityLabel(_:)` on icon-only controls, `accessibilityHidden(_:)` on decoration, `accessibilityElement(children:)` to read a row as one item.
- A chart gets a description: `accessibilityChartDescriptor(_:)` when the default reading isn't enough.

### Patterns

| Pattern | Native container | What agents get wrong |
|---|---|---|
| [Settings](../patterns/settings.md) | iOS: `Form` with `Section(content:header:footer:)`, `Toggle`, `Picker` (`.menu`, `.segmented`, `.navigationLink`), `LabeledContent`, `NavigationLink`. macOS: the `Settings` scene (it adds the Settings menu item and its shortcut), `SettingsLink`, `Form` with `.formStyle(.grouped)`. Values in `@AppStorage` | A Save button. Rows hand-built from `HStack` instead of `Form`. A theme switch nobody asked for |
| [List–detail](../patterns/list-detail.md) | `NavigationSplitView` with two or three columns, a `List` with a selection binding, `searchable(text:placement:prompt:)`, `swipeActions(edge:allowsFullSwipe:content:)`, `contextMenu(menuItems:)`, `refreshable(action:)`. Nothing selected: `ContentUnavailableView`. Restore the selection with `@SceneStorage` | A second layout for iPhone: the split view collapses into a stack by itself at compact width. A hand-drawn selection highlight. The detail in a sheet |
| [Landing page](../patterns/landing-page.md) | Not applicable to an app. The nearest thing is the App Store product page, which is out of scope here | A marketing screen inside the app before the product |
| [Forms and sign-in](../patterns/forms.md) | `Form`, `TextField(_:text:prompt:)`, `SecureField`, `textContentType(_:)` (`.username`, `.password`, `.newPassword`, `.oneTimeCode`), `keyboardType(_:)` on iOS, `submitLabel(_:)`, `onSubmit(of:_:)`, `@FocusState` with `focused(_:equals:)`. Sign in with Apple: `SignInWithAppleButton`. Passwords and passkeys: `ASAuthorizationController`. Another provider: `ASWebAuthenticationSession` | A redrawn Sign in with Apple button. No content types, so AutoFill and one-time codes don't work. A field error shown in an alert instead of the section footer |
| [Navigation](../patterns/navigation.md) | `TabView` with `Tab` (iOS 18, macOS 15) and `.tabViewStyle(.sidebarAdaptable)` (iOS 18, macOS 15): a bottom tab bar on iPhone, a top tab bar that can become a sidebar on iPad, a sidebar on Mac. Search as `Tab(role: .search)`. Depth: `NavigationStack` with `navigationDestination(for:destination:)`. Titles: `navigationTitle(_:)`, inline by default (`toolbarTitleDisplayMode(.inline)`), large only on a top-level destination. Actions: `toolbar(content:)` with `ToolbarItem` placements. Mac menu bar: `Commands` | A custom tab bar or a hamburger drawer. Actions in the tab bar. A hidden or redrawn back button. A tinted toolbar background |
| [Dialogs and sheets](../patterns/dialogs-and-sheets.md) | `sheet(isPresented:onDismiss:content:)` holding a `NavigationStack`, with `ToolbarItem(placement: .cancellationAction)` and `.confirmationAction`; `presentationDetents(_:)`, `interactiveDismissDisabled(_:)` while there is unsaved input. `alert(_:isPresented:actions:message:)` for the rare interruption; `confirmationDialog(_:isPresented:titleVisibility:actions:message:)` for a choice of actions; `popover(isPresented:attachmentAnchor:arrowEdge:content:)`; `Menu` | An overlay built from a `ZStack` and a dimmed colour. Hard-coded button order: give roles and placements, and the system orders them per platform (on a Mac sheet Cancel sits beside the confirm button, both trailing). "OK" and "Yes" as labels. A sheet on a sheet |
| [States](../patterns/states.md) | Empty and failed: `ContentUnavailableView`, and `ContentUnavailableView.search` for no results. Loading: `ProgressView()`, or `ProgressView(value:total:)` when the amount is known; `redacted(reason:)` with `.placeholder` for content-shaped placeholders. An error the person must act on: `alert(isPresented:error:actions:)`. Undo: register with the `undoManager` from the environment | A spinner over content that is already on screen. A custom illustration for every empty list. An alert for every error. A hand-built toast: the system has none, so prefer undo and inline status |
| [Tables and dashboards](../patterns/tables-and-dashboards.md) | `Table` with `TableColumn`, a `sortOrder` of `KeyPathComparator` values, a selection binding, `contextMenu(forSelectionType:menu:primaryAction:)`. Charts: Swift Charts (`Chart`, `BarMark`, `LineMark`, `chartXAxis(content:)`, `chartForegroundStyleScale(_:)`). Tiles: `Grid` or `LazyVGrid`, `GroupBox`. Numbers through a `FormatStyle` | Expecting columns on iPhone: at compact width a `Table` shows only its first column, so put the row's key facts there when `horizontalSizeClass` is `.compact`. Charts drawn from shapes. Status by colour alone |
| [Onboarding](../patterns/onboarding.md) | The launch screen (`UILaunchScreen`) looks like the first screen, not like a logo. A welcome is one screen or one sheet, remembered in `@AppStorage`. Permissions: a purpose string (e.g. `NSLocationWhenInUseUsageDescription`) and a request at the moment of use. Denied: say what is missing in place and open Settings with `UIApplication.openSettingsURLString` through `openURL`. Hints: TipKit (`Tip`, `TipView`, `popoverTip(_:arrowEdge:action:)`) | A paged carousel of illustrations. Every permission asked at launch. A coach-mark tour: Apple's TipKit guidance says tips are not for guiding people through the app |

### Details that differ by platform

- **Sheet buttons.** iOS puts `.cancellationAction` leading and `.confirmationAction` trailing in the bar. macOS puts both at the trailing edge of the sheet, Cancel first. The placements are the rule; the positions are the system's.
- **Alerts.** With no actions the system adds "OK". It adds no Cancel: give a button `role: .cancel`. The system may reorder buttons by role. Mark the default with `keyboardShortcut(.defaultAction)`; a destructive button is never the default.
- **Confirmation dialogs** are an action sheet on iPhone and a popover at regular width, where a tap outside dismisses them.
- **Popovers** become sheets on iPhone. Override with `presentationCompactAdaptation(_:)` only for a very small popover.
- **Sheets** are `.large` by default. With more than one detent people can drag between them; show the indicator with `presentationDragIndicator(_:)`. Sheet size on iPad and Mac: `presentationSizing(_:)` (iOS 18, macOS 15).
- **Closing with unsaved changes:** `interactiveDismissDisabled(_:)`, then a confirmation dialog. On Mac windows and sheets: `dismissalConfirmationDialog(_:shouldPresent:actions:message:)` (macOS 15, iOS 27).
- **Forms** are grouped lists on iOS and aligned vertical stacks on macOS. Don't force one platform's look onto the other.
- **Newer button roles:** `.close` and `.confirm` (iOS 26, macOS 26) let the system draw the standard close and confirm buttons. The tab bar can minimise on scroll with `tabBarMinimizeBehavior(_:)` (iOS 26).

## In code

A sheet that follows the pattern on every platform:

```swift
.sheet(isPresented: $isEditingEmail) {
    NavigationStack {
        Form {
            TextField("Email", text: $draft, prompt: Text("name@example.com"))
                .textContentType(.emailAddress)
        }
        .navigationTitle("Change email")
        .toolbar {
            ToolbarItem(placement: .cancellationAction) { Button("Cancel", role: .cancel) { isEditingEmail = false } }
            ToolbarItem(placement: .confirmationAction) { Button("Done") { save() }.disabled(!draftIsValid) }
        }
    }
    .interactiveDismissDisabled(draft != email)
}
```

A destructive confirmation whose button names the action:

```swift
.confirmationDialog("Delete this notebook?", isPresented: $isConfirming, titleVisibility: .visible) {
    Button("Delete notebook", role: .destructive) { delete() }
} message: {
    Text("Its 42 notes are deleted from all your devices.")
}
```

### UIKit and AppKit

| Job | UIKit | AppKit |
|---|---|---|
| Text styles | `UIFont.preferredFont(forTextStyle:)` with `adjustsFontForContentSizeCategory` | `NSFont.preferredFont(forTextStyle:options:)` |
| Semantic colours | `UIColor.label`, `.secondaryLabel`, `.systemBackground`, `.systemGroupedBackground`, `.separator`, `.tintColor` | `NSColor.labelColor`, `.secondaryLabelColor`, `.windowBackgroundColor`, `.controlAccentColor` |
| Split and tabs | `UISplitViewController`, `UITabBarController`, `UINavigationController` | `NSSplitViewController`, `NSToolbar` |
| Sheets and alerts | `UISheetPresentationController`, `UIAlertController` | `NSAlert` |
| Empty states | `UIContentUnavailableConfiguration` (iOS 17) | none; build it from labels |
| Materials | `UIVisualEffectView`, `UIGlassEffect` (iOS 26) | `NSVisualEffectView` |
| Tables | `UICollectionView` | `NSTableView` |

## Don't

- Don't bundle a font for interface text, and never name or embed the system font files.
- Don't hard-code colours, point sizes or frame heights on text: they break dark mode, Increase Contrast and Dynamic Type.
- Don't redraw a system control (a switch, a segmented control, a back button, a search field) to restyle it.
- Don't build a web-style hamburger drawer, a custom tab bar, or a toast.
- Don't put glass, a material or a shadow on rows and cards.
- Don't branch on device idiom. Branch on size class, and only where the container doesn't adapt by itself.
- Don't use `tabItem(_:)` in new code where the deployment target allows `Tab` (iOS 18, macOS 15); Apple's documentation marks `tabItem(_:)` deprecated in favour of `Tab`.
- Don't copy `tokens.css` values into a Swift constants file.

## Related

[README.md](README.md) (what carries over) · [`preferences.md`](../preferences.md) · [`checklist.md`](../checklist.md) · [patterns](../patterns/README.md) · HIG digest: [typography](../research/hig-digest/typography.md), [color](../research/hig-digest/color.md), [materials](../research/hig-digest/materials.md), [icons-and-symbols](../research/hig-digest/icons-and-symbols.md), [accessibility](../research/hig-digest/accessibility.md), [sheets-and-modality](../research/hig-digest/sheets-and-modality.md), [alerts](../research/hig-digest/alerts.md) · Apple: [SwiftUI](https://developer.apple.com/documentation/swiftui), [Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass), [Applying Liquid Glass to custom views](https://developer.apple.com/documentation/swiftui/applying-liquid-glass-to-custom-views), [Specifying your app's color scheme](https://developer.apple.com/documentation/xcode/specifying-your-apps-color-scheme)
