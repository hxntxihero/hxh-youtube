# hxh for YouTube

Stylus userstyle `hxh-youtube.user.css` that brings the "hxh" look (owner's Discord theme) to YouTube.
Own project. Not based on Alexis Modern, no credits. Licence undecided (owner's call, leave @license out).
Design reference (READ-ONLY, never edit): `C:\Users\zhike\AlexisModernTheme\hxh.source.css`. Learn the language, never port its selectors.

## Status
- 2026-12-20: setup done (git, .gitignore, serve.cmd, brace-check.js). masthead.json probed (Zen Internet off for YouTube).
  Steps 1-4 + channel pages + watch page (v0.2.5) confirmed. Nothing committed.

## DOM facts (masthead.json, Firefox 162 / Zen, dark)
- Dark = `dark` attr on <html> (+ darker-dark-theme). html + ytd-app paint #0f0f0f.
- Top bar glass is YouTube's `ytd-app #frosted-glass` (fixed, z 2018, rgba(15,15,15,.8) blur 48px; class with-chipbar → 112px, covers chips too). ytd-masthead itself is transparent.
- Search: `yt-searchbox` (not ytd-searchbox). Parts: .ytSearchboxComponentInputBox (radius 40 0 0 40), .ytSearchboxComponentSearchButton (0 40 40 0, .8px border),
  focus class ytSearchboxComponentHostIsFocused / InputBoxHasFocus. Suggestions: .ytSearchboxComponentSuggestionsContainer (abs, in yt-searchbox), rows .ytSuggestionComponentSuggestion.
  Keyboard-highlighted suggestion class not seen yet.
- Buttons: #voice-search-button (round, rgba .1), bell ytd-notification-topbar-button-renderer > yt-icon-button#icon (40px), Create = button.ytSpecButtonShapeNextTonal, #avatar-btn.
  Hover fills: yt-interaction .fill / yt-touch-feedback-shape (YouTube's, kept).
- Probe gaps: stylesheets are unreadable from page scripts in Zen (6 blocked) so --yt-spec-* values unknown; tile hover not captured (the inline preview covers the tile).
- Browser: Zen (Firefox-based). Display scaling 125% (DPR 1.25).

## To do (one area per step, owner confirms each)
1. masthead + search  ✓ confirmed 2026-12-20 (not committed yet)
2. filter chips + home grid tiles  ✓ confirmed 2026-12-20 (not committed yet)
   Inline preview = ytd-app > div#video-preview > ytd-video-preview-loader > … ytd-video-preview (OUTSIDE the tile): while it plays,
   tile :hover is false. YouTube's .ytSpecTouchFeedbackShapeHoverEffect stays opacity 1 (script-driven) → our card is that layer.
   Chip states: .ytChipShapeChip.ytChipShapeActive (selected, #f1f1f1) / .ytChipShapeInactive (rgba .1), radius 8.
   Chip bar = #chips-wrapper position fixed (top 56, z 2019) over #frosted-glass. Edge-fade arrows were hidden in the dump (wide window): unstyled.
   Owner has Shorts removed by uBlock Origin: no Shorts styling.
   Known: chip = yt-chip-cloud-chip-renderer[selected] > … chip-shape > button.ytChipShapeButtonReset > div.ytChipShapeChip(.ytChipShapeInactive, radius 8, rgba(255,255,255,.1)).
   Tile = ytd-rich-item-renderer > yt-lockup-view-model > .ytLockupViewModelHost; no card bg; YouTube's hover = yt-touch-feedback-shape
   (.ytSpecTouchFeedbackShapeHoverEffect, inline colour from the thumbnail, margin -12px). Thumb = yt-thumbnail-view-model (radius 12).
   Grid has elements-per-row attr + --ytd-rich-grid-* inline vars: colours only there.
3. sidebar / guide  ✓ confirmed 2026-12-20 (not committed yet), together with the #2b2b2b content card
   Guide = tp-yt-app-drawer#guide (fixed, 240px, transparent → page base) > … ytd-guide-renderer > ytd-guide-section-renderer (padding 12, a side border)
   > ytd-guide-entry-renderer ([active] = rgba .1 fill on the entry, radius 10) > a#endpoint (YouTube's hover fill is here) > tp-yt-paper-item
   (keyboard focus: [focused] + its ::before). #newness-dot = static 4px blue dot. Collapsible: ytd-guide-collapsible-(section-)entry-renderer.
   Mini guide = ytd-mini-guide-renderer[mini-guide-visible] > ytd-mini-guide-entry-renderer (hover fill on itself, 64x76). Its selected state not probed.
4. menus / popups  ← reworked 2026-12-20 (v0.0.2): owner said menus still looked default. Panel = lifted #2b2b2b glass (--hxh-menu-glass .78),
   top sheen, .14 hairline, deep shadow; same recipe on search suggestions. Verified selectors match in the built-in browser. Awaiting verdict
   All dropdowns: ytd-popup-container > tp-yt-iron-dropdown (fixed, z 2202+, no backdrop-root ancestors) > #contentWrapper >
   yt-sheet-view-model (⋮ menu; radius 12, blur 8, inner yt-contextual-sheet-layout paints #282828; rows yt-list-item-view-model),
   ytd-multi-page-menu-renderer (notifications + account; paints #282828 itself, overflow auto; header ytd-simple-menu-header-renderer #282828, not sticky;
   rows ytd-notification-renderer, hover = rgba .1 on the row; #new = blue unread marker), ytd-menu-popup-renderer (rows ytd-menu-service-item-renderer > tp-yt-paper-item).
   Tooltip = tp-yt-paper-tooltip > div#tooltip (#616161, radius 4, opacity .9, keyFrameFadeInOpacity).
   Account menu itself was not captured (probe deduped it with notifications: same key); styled by the shared selectors.
   Avatar (#avatar-btn) and Create had no visible hover: owner asked for one (added in section 1).
5. watch page (player controls, description, comments)  ← watch-probe.js → watch.json
   ytd-watch-flexy carries video-id: probes must mask it (and any v= value).
   v0.2.0 (2026-12-20, owner asked for all of it at once; confirmed at v0.2.5): section 5 in the CSS.
   - Owner's empty right column was ANOTHER theme of theirs, not hxh (watch.json #related had no children).
   - Player: flexy[rounded-player] #player-container-inner radius 12 → hairline + shadow. Player controls = "delhi modern"
     (round dark pills rgba(0,0,0,.3)); progress .ytp-play-progress (red→pink gradient), .ytp-scrubber-button, .ytp-progress-list.
     Menus .ytp-popup.ytp-settings-menu (rgba 0 0 0 .6, radius 12), rows .ytp-menuitem (table-row). .ytp-tooltip-bg holds the
     storyboard frame: don't recolour it.
   - Ambient glow: #cinematics > div (scale 1.5,2) > canvas, much larger than the player with hard edges; on our #1f base it
     drew a dark box → canvas mask radial fade.
   - Metadata: #title h1, #owner (ytd-video-owner-renderer, #avatar 40px), #subscribe-button button (Tonal = subscribed),
     #actions: segmented-like-dislike-button-view-model (halves radius 20 0 0 20 / 0 20 20 0), Tonal buttons;
     #description (rgba .1, radius 12) + yt-interaction#description-interaction; beside it yt-video-metadata-carousel-view-model.
   - Right column: #secondary #related ytd-watch-next-secondary-results-renderer ytd-item-section-renderer #contents >
     yt-lockup-view-model (horizontal; hover layer -6px, thumb radius 8). Chips there are chip-view-model (not
     yt-chip-cloud-chip-renderer) → chip rules now use :is(yt-chip-cloud-chip-renderer, chip-view-model) (also hits channel chips).
   - Comments: ytd-comments-header-renderer, ytd-comment-thread-renderer > ytd-comment-view-model, ytd-comment-engagement-bar.
   v0.2.1: player menu rows = table rows; YouTube tints rows with aria-checked=true (looked like stuck hover) → rows clear,
     cells (.ytp-menuitem-icon/-label/-content) carry hover, rounded ends. Control pills: saturate removed (red video → red pills).
     Player focus = .ytp-probably-keyboard-focus inset blue box-shadow → accent outline. Comments: author 13/600, time .45,
     text lh 21; simplebox #placeholder-area = glass pill; replies toggle is #more-replies-sub-thread (not #more-replies).
   v0.2.2: pills still went red (YouTube bg is black .3) → pills themselves get rgb(18 18 20/.62) + blur(16px) saturate(.3).
     Related ⋮ button is padded 0 16px inside 40px (off-centre in Zen) → padding 0, flex centre, 40px circle.
     Simplebox avatar 24px → 36px + 16px gap like comments; pill 36px tall, starts at the comments' text column (+52px).
   v0.2.3: comment ⋮ = #action-menu (absolute top -12 right 0, signed in only, display none signed out) > yt-icon-button > button
     (inline-block) → top -4 right -8 (12px in from the hover well corner), button flex-centred.
   v0.2.4: ambient glow was weak: canvas box = player box scaled (1.5,2), so the player hides its middle and the old
     mask (solid to 35%) dimmed the visible rim. Mask solid to 60%; new --hxh-ambient (1.4) = saturate + brightness, <1 fades.
   v0.2.5: still weak → mask solid to 75%, brightness .7+.3×k, --hxh-ambient 1.7, player drop shadow .7 → .35 (it covered the glow below).
   - Not checked: signed-in parts (subscribed state, liked state), theater/fullscreen, live chat, Zen.
6. light mode (v0.3.0, awaiting verdict): YouTube light = no [dark] attr on <html> (built-in browser colorScheme light).
   Accent now goes through internal --hxh-a/--hxh-a-ink (22+3 uses); light sets them to the -light settings.
   Dark tokens on :root AND html:not([dark]) #movie_player (player stays dark, keeps dark accent + dark popups).
   Light tokens on html:not([dark]): ink 0 0 0, shade-k .45, base #ecedf0, card/raised #fff, border black .09.
   All 13 html[dark] gates → html:root (same specificity). Banner header text-shadow now × shade-k.
   Checked in built-in browser: home card, chips, hover tile (white + shadow), ⋮ menu, watch, channel banner fade.
   Tab slider looked offset only because the test CSS loaded after YouTube measured the tabs; fine after a tab switch.
   v0.3.1 (owner liked light): control pills see-through glass (18 18 20/.34, blur 20 saturate .25 brightness .8; no
     backdrop root above them). Light mode: progress fill + scrubber = --hxh-accent-light on a brighter white track (.45/.6/.75). Owner: dark bar "alright but confusing", kept for now.
   v0.3.2: top bar mismatched on non-Home pages: #frosted-glass shows only on Home (class with-chipbar); elsewhere it is
     class none and ytd-masthead #background paints YouTube #fff/#0f0f0f → it gets the same base glass + blur.
   v0.3.3 search capsule: pill painted on .ytSearchboxComponentInputContainer (box + button transparent, no seam).
     YouTube shows .ytSearchboxComponentInnerSearchIcon only when focused and drops the box margin 32→0 (jump) → icon hidden,
     margin 0 always, our magnifier = InputBox::before (SVG mask). "/" keycap = InputBox::after via :has(input:placeholder-shown),
     unfocused only. Button 44px, ::before 32px circle (right 4px), icon margin-left 4px = centred; focused → accent fill.
     Focus = host class ytSearchboxComponentHostIsFocused: brighter, scale(1.012), halo on container ::after (opacity).
     Never put ::before/::after inside :is() (voids the whole selector list).
   v0.3.4: light-mode tooltip was blank: tp-yt-paper-tooltip #tooltip text is always white (YouTube), card went white →
     color ink .92, frosted card/.82 + blur 16, padding 6 12, 500 weight, radius 10, hairline + top sheen. Fade-in (opacity .9) kept.
   v0.3.5: user disliked the "/" keycap and the accent halo (focused capsule didn't match the suggestions' tone) → keycap removed;
     focus layer (container ::after, z -1, container isolation) now uses the suggestions' exact glass (card/menu-glass, blur, .14
     hairline, top sheen, soft shadow); the container's own grey fill + hairline go transparent/none while focused. Checked light + dark.
7. Zen Internet compatibility: test hxh solid (Zen Internet off for YouTube) and hxh see-through (Zen Internet on, only its transparency features)

## Discord pass (v0.0.3, 2026-12-20, awaiting verdict)
- Owner wants YouTube closer to Discord: colours, rounded edges, fewer separators, fix visual bugs, animations.
- Home = floating #2b2b2b card on ytd-browse[page-subtype=home]::before (position absolute, NO z-index, no isolation on ytd-browse:
  that would trap the fixed chip bar under #frosted-glass). Starts 64px into ytd-browse (under the chip bar), --hxh-card-gap 6px sides.
  Channel pages have many static children in ytd-browse (they'd sit under ::before): they keep the flat card.
- Tile hover card margin -8px / radius 20 (was YouTube's -12) so it fits inside the card gap (grid margin is 16px).
- Masthead hairline removed. Guide: no section lines, Discord category titles (12px caps muted), rows muted .68 → white on hover/active,
  active mark = 4px pill at left -12px (sidebar edge, inside #guide-inner-content). Thin scrollbars.
- Not yet: Discord-style animations beyond hover fades, the subscriptions/you header links ("Подписки >" / "Вы >" entries), watch page.

## Channel pages (v0.0.4, channel.json, awaiting verdict)
- ytd-browse[page-subtype=channels] > yt-page-header-portal (abs) + div#header > ytd-tabbed-page-header > tp-yt-app-header (fixed z 1:
  banner yt-image-banner-view-model abs radius 16, #page-header, tp-yt-app-toolbar[sticky] with tabs) + ytd-two-column-browse-results-renderer
  (relative, centered 1284px grid). Toolbar sticks at top 56 when scrolled and YouTube paints it #0f0f0f → our top-bar glass.
- Tabs: tp-yt-paper-tabs > yt-tab-group-shape (overflow hidden) > yt-tab-shape[aria-selected] (margin-right 24), underline =
  .tabGroupShapeSlider, hover bar = .ytTabShapeTabBar, #tabs-divider = full-width line. Now pills (padding 12, margin 4).
- Card top anchored to the grid column (anchor-name --hxh-grid, 64px fallback); header height varies per channel.
- Built-in browser: resize_window colorScheme dark gives a REAL dark YouTube (forcing the dark attr on a light page breaks colours).

## Channel profile (v0.0.5, awaiting verdict)
- Owner found v0.0.4 boring: wanted a bigger banner, all channel info on the banner's fade, a wider + gently bigger video list.
- Banner height = #page-header-banner-sizer padding-top (YouTube ~16% of width); set to --hxh-banner-height. tp-yt-app-header and
  div#header re-measure themselves, so tabs and grid follow (tested). Scoped to ytd-tabbed-page-header[has-inset-banner].
- Info: #page-header margin-top -55% of banner height, 24px in; fade = #page-header-banner-sizer::after gradient to base (z auto,
  paints above the banner). The banner's old mask-image was dropped.
- Width: YouTube pins the grid with `.grid-N-columns { width: var(--ytd-grid-N-columns-width) !important }` (class changes with
  window) and the header with padding/margin calc(50% - 642px) on #page-header, #page-header-banner, tp-yt-paper-tabs.
  All set to --hxh-channel-width (1600px) with 16px edges; videos stay 3 per row so they grow (347 → 400px at 1536px window).
- Built-in browser zoom action crops the LAST screenshot; take a new screenshot after changes.

## v0.0.6 (owner: "nice but could be better")
- Banner edge to edge: #page-header-banner padding = --hxh-card-gap (info, tabs, grid keep --hxh-channel-width).
- Header buttons (yt-flexible-actions-view-model button): Subscribed/Join = .ytSpecButtonShapeNextTonal → glass pill
  (ink .1, hairline, blur, hover .18); Subscribe (signed out / not subscribed) = .ytSpecButtonShapeNextFilled → accent.
- Tile hover bug: large tiles (yt-touch-feedback-shape.ytSpecTouchFeedbackShapeThumbnailSizeLarge, channel grids) carry an
  INLINE margin -12px on the hover layer's parent; with our -8px the card went 20px out. Parent margin forced to 0.
- v0.0.7: owner's window is ~2400px CSS wide (small zoom), so the 1600px cap left big empty sides. Column now left-aligned
  (grid margin 24, #page-header padding 24/40, tabs margin 20), full width; --hxh-channel-width removed. Columns:
  --ytd-rich-grid-items-per-row overridden (!important beats YouTube's inline var) with
  max(3, round(down, (100vw - 300px) / --hxh-video-min-width)) → 4 per row at 2560px, 3 at 1536px (tested Chromium).
- v0.0.8 (polish step 1 of 5: sliding tab pill + 12px grid padding-top above the chips). Tab DOM: yt-tab-group-shape
  (relative, overflow hidden) > .tabGroupShapeTabs > yt-tab-shape (host width measured by JS) + .tabGroupShapeSlider (abs,
  bottom 1, margin-top -2, inline width + translateX). YouTube's JS ASSUMES 24px margin after each tab (offset = sum(width)
  + n*24); changing the margin misplaces the pill, so only padding changes. Capsule 4px inset → slider left 4px.
  v0.0.9 banner photo masked to transparent (AA rim at rounded corners). v0.1.0 step 2: h1 34/700/-.022em, stats .62
  (@handle first-child .88/600), description .55, avatar host ring base 4px + hairline + shadow (host needs radius 50%).
  v0.1.1: one 40px left edge (header padding 40, tabs margin 40, grid margin 32 + item 8). Items forced to 8px side
  margins: YouTube JS adds .ytdRichItemRendererNoFirstColumnMargin by ITS column count, which in Zen didn't match ours
  (row 2 was 8px off). Chips: chip-bar-view-model has padding-left 8 → also on the edge.
  v0.1.2 step 3: channel tiles drop the grey hover card (opacity 0, channels only; Home keeps it); yt-thumbnail-view-model
  scales 1.03 + soft shadow on ytd-rich-item-renderer:hover. Preview player alignment over the zoomed thumbnail untested
  (built-in browser is signed out, previews don't play). Avatar: compact header = ...ButtonExtraLarge (72px), large =
  ...ButtonGiant (160px); --hxh-avatar-size (96px) sizes headline image + host + [class*=AvatarSize] for ExtraLarge only.
  v0.1.3 step 4: entrance keyframes hxh-fade (banner) / hxh-rise (header, tabs toolbar, first 12 grid items, --hxh-i
  stagger 40ms), fill backwards. YouTube RECYCLES ytd-rich-item-renderer on chip/channel switches → only plays on fresh
  elements (page load). Verified running in Chromium by re-applying the style.
  v0.1.4 step 5: banner img parallax, animation-timeline scroll(root), range 0-400px, translateY(400px*k) scale(1+k/3),
  k = --hxh-banner-parallax (.3), in @supports. Firefox ships scroll-driven animations by default since 159 (2026-10-27).
  Banner host (yt-image-banner-view-model) is overflow hidden, img inside. All 5 channel polish steps done. Old note: (check
  Firefox scroll-driven animation support first). Chips could join the segmented look.
- Channel Home tab shelves (yt-horizontal-list-renderer #items) are JS-sized to 6 items (1308px) and don't fill the wider
  column; left as is for now.

## Zen Internet (owner also uses it: github.com/sameerasw/zeninternet, styles from sameerasw/my-internet youtube.com.css, MIT)
- Decision 2026-12-20: one stylesheet, no copied CSS. `--hxh-backdrop-alpha` 1 = solid own base, 0 = see-through for Zen's window.
  Numeric on purpose: word settings need @container style(), which Zen may not support (masthead probe checks).
- It injects one `<style id="zeninternet-styles">` last in <head> (re-appended on changes), refreshes every 2h.
  Makes html/body/ytd-app/masthead/guide/player transparent; per-site toggles also hide #frosted-glass, voice search, Shorts,
  mini guide, blurred control bar, theater comments panel, `filter: blur` on #page-manager while searching (a backdrop root!).
- Overlapping features fight ours: recommend owner turns those off per site and keeps only transparency.
- Probe with Zen Internet OFF for youtube.com (probes record `zenInternet`).

## Workflow
- Load and follow the ui-ux-pro-max skill before designing, building, fixing or reviewing.
- Probe first, never guess the DOM. Probes: read-only `*-probe.js`, store into `window.__x`, owner runs `copy(__x)` and saves .json here.
  Record tags, classes, attributes (text-bearing ones masked), sizes, computed styles only. Never titles, channel names, account, comments, thumbnails.
  Hover popups: MutationObserver captures by itself + an `xxxDone()` function (remind owner to type the brackets).
  Owner sometimes saves under another name: check the newest .json.
  Tiles carry the video id in a class (`content-id-…`): probes must mask it (masthead.json was scrubbed after the fact).
  Hover on tiles: the inline preview steals :hover, so capture after a delay without a :hover check.
- Firefox console asks to type `allow pasting` once before pasting.
- Every new probe X-probe.js: also create an empty X.json next to it (owner opens it, pastes, saves),
  and put the probe on the owner's clipboard, ready to paste:
  `powershell -NoProfile -Command "Get-Content -Raw -Encoding UTF8 'B:\Adil\hxh-youtube\X-probe.js' | Set-Clipboard"`
- Owner runs uBlock Origin (Shorts hidden). Probe with it on: that is the YouTube we style.
- After each change: `node brace-check.js` (must end at depth 0), explain in plain words, ask how it looks after reload.
- Edit CSS with Edit or node scripts, not sed. Python is `py`.
- Git: commit only when asked, small commits per confirmed part, no Co-Authored-By / "Generated with" lines. Probes + .json are gitignored.
- Install / live reload (Firefox can't let extensions read file:// URLs, so serve over localhost):
  `py -m http.server 8787 --bind 127.0.0.1` in this folder, open http://127.0.0.1:8787/hxh-youtube.user.css,
  Stylus shows its install page: tick "Live reload", Install. Keep the server running while working.
  Zen: live reload only fires while the install tab is awake (owner had to visit it after each edit: Zen unloads/throttles
  background tabs). Fix: keep it in Zen split view next to YouTube, or exclude 127.0.0.1 from Zen tab unloading.

## Feedback learned
- 2026-12-20 owner: "changes barely noticeable, only the glass blur was". Strengths of ~.05-.07 on #1f1f1f are invisible next to
  YouTube's own .1 fills, and a near-white accent matches YouTube's white selected chip. Aim for clearly visible structure:
  hover wells ~.1, hairlines ~.11-.14, solid #2b2b2b cards. Next: a #2b2b2b content card on the #1f1f1f base (Discord's chat-card
  signature). Built 2026-12-20 from layout.json: `html[dark] ytd-browse` = #2b2b2b card (top-left --hxh-card-radius 16px,
  inset hairline on the top/left edges); tile hover card moved to --hxh-raised #383838 so it still lifts off the card. Confirmed.
  Layout: ytd-browse fills right of the 240px guide / under the 56px masthead, overflow hidden (clips its own corner).
  #frosted-glass is base-tinted (#1f1f1f .72) and covers the card's top 112px on Home (chip bar): check the seam.

- Owner: a plain "ok" / moving on = the last change looks fine (confirmed). Don't ask again.

- 2026-12-20: never mark a step confirmed from an ambiguous reply ("ok work?"). Dark-on-dark tweaks (#121212 glass vs YouTube #282828) read as "default":
  change something visible (lighter card, clear hairline, shadow). Bump @version on every change so the owner can see in Stylus which one is installed.
- Built-in browser (Chromium, not signed in) can test selectors: open a /results page, inject the section CSS in a <style>, open a ⋮ menu.

## Design language
- Calm, minimal glass; blur only where cheap (masthead, menus, player-control pill). No blur on the thumbnail grid or over playing video: tint only.
- Base #1f1f1f, card #2b2b2b, one accent setting (--hxh-accent / --hxh-accent-ink, plus light variants).
- Hairline borders, pill chips/tabs/search, round glass icon buttons.
- Tile = "Active Now card": tinted gradient, one hairline, soft shadow; hover = lift on ::before + shadow on ::after, element's own box stays still.
- List hover = glass on ::before, instant in, fade out. Selected row = soft fill + small accent mark on the left.
- Motion: transform/opacity only, prefers-reduced-motion respected, visible focus states. No pulsing/breathing dots anywhere.
- Banners/images fade softly into the glass, never a hard line.
- Every option is a documented --hxh- variable in the SETTINGS block (values + default). Dark and light.

## CSS rules learned
- Backdrop roots: ancestor with opacity < 1, filter, mask or backdrop-filter blocks a descendant's blur. Fading popup wrapper → glass on the element itself or its ::before, animate that.
- Never animate size/position of blurred panels. Don't lift a hovered element itself; move its ::before and content.
- :has(): no nesting, no [class*=] inside its argument, no searching big lists, no body:has()/:root:has().
- Never set inherited properties (custom vars, color, cursor, scrollbar-color) on :hover/:focus-within of big containers.
- Change colours only, never sizes, on virtualized / JS-measured layout (the rich grid computes items per row).
- Don't override YouTube's keyframes; add motion with transitions on translate/opacity.
- DPR 1.25: round text shifts to device pixels (--hxh-dpx = .8px), avoid scale animations on text.
- Prefer stable ytd-*/yt-*/tp-yt-* element names, [role] and attributes, and --yt-spec-* colour variables.
