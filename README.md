> **Instant Replay (24 November 2026):** Lolite Clips can now keep a temporary **30- or 60-second replay buffer** after you explicitly enable screen capture. Press **Alt+Shift+R** to save a recent moment privately in My Clips while capture continues. Includes buffer progress, a persistent replay indicator, bounded memory and playable WebM snapshots. [Replay controls and browser limitations](docs/LOLITE-CLIPS.md#instant-replay-24-november-2026).

> **Admin Center moderation (18 November 2026):** Browse Lolite account creation dates, ban and timeout accounts with a recorded reason, apply a 45-minute Classroom Pause, and **Unban** directly from the selected account. Optional ban-screen artwork can be chosen from a saved PNG/JPG/WebP image (up to 2 MB) and switched on or off without removing the ban. [Moderation guide](docs/ACCOUNT-MODERATION.md).

> **App Store & Game Store (18 November 2026):** Every Lolite app and game is free to install or launch. Removed the OS currency, paid filters, storefront wallet, paid unlocks and Quests money rewards. Existing installs, user data and Life RP saves are preserved. Life RP is a separate game and still has its own in-game job/progression economy.

> **Lolite accounts & game activity (11 November 2026):** One existing username/password account now signs in to the desktop, games and chat. Startup login, automatic login, separate desktop data, friends activity, gaming profiles, playtime and copyable game cards are included. Native Discord RPC is implemented; a Discord application ID must be configured before it can connect. [Details](docs/ACCOUNTS-AND-ACTIVITY.md).

> **Wallpaper update (11 November 2026):** Replaced the previous wallpaper selection with all **840 LivelyWallpaper.app live wallpapers**, including **750 labelled 4K**. Search, category filters, real image previews, original/HD/preview quality, smooth loops and wallpaper colour adaptation are included. Videos stream directly from the source CDN and require internet. Existing wallpaper selections migrate to the new collection; uploads made after this replacement remain supported. [Details and validation](docs/LIVELY-WALLPAPERS.md).

> **Game Store update (11 November 2026):** Added 1,702 game versions from the supplied ZIPs: 874 GenizyMath and 828 Chicken King's Vault versions, with actual launch HTML and included assets hosted in Lolite. Matching titles share server choices, and UGS remains the default where available. Twelve incomplete Chicken King versions are documented in [the import report](html%20games/collections/import-report.json). Mountain Games remains retired. See [collection details](html%20games/collections/README.md). Previous notes below are historical.

## Launch Lolite OS

- **[Download Lolite OS for Windows](https://github.com/darby9123-arch/Lolite-OS/releases)** — install `LoliteOS-Setup.exe` from a desktop release; includes the app and dedicated launcher
- **[Windows build, update and distribution guide](docs/DESKTOP.md)**
- **[Launch Lolite OS on GitHub Pages](https://darby9123-arch.github.io/Lolite-OS/)** — play and use Lolite OS in your browser
- **[Lolite UI Lab — Interactive UI Preview](https://darby9123-arch.github.io/Lolite-OS/ui-preview/)** — experiment with cursor glow, new windows, Start menu, Game Store, Chat, Settings, wallpapers and component designs (separate from the real OS).
- **[Open Lolite OS on Vercel](https://lolite-os.vercel.app/)** — alternate hosted version

- **[Lolite Play](https://lolite-play.vercel.app/)** — alternate Vercel address
- **[Lolite Desktop](https://lolite-desktop.vercel.app/)** — alternate Vercel address
- **[Lolite Web](https://lolite-web.vercel.app/)** — alternate Vercel address
- **[Play Lolite OS](https://play-lolite-os.vercel.app/)** — alternate Vercel address

These four addresses point to the same Vercel project as `lolite-os.vercel.app`; they are not independent hosting providers. GitHub Pages may have a newer release until Vercel is redeployed.


# Lolite OS

**Browser hosting note:** GitHub Pages is a static preview and cannot run the proxy backend. Scramjet also needs a persistent WebSocket-capable Node host. See [Browser Hosting Requirements](docs/BROWSER-HOSTING.md); the repository now includes a `Dockerfile` and `render.yaml` for that host.

Ultraviolet, Scramjet, and Sandstone offer direct browsing on both web hosts. **Open in tab** opens sites that need a regular browser tab. The original relay modes depend on separately configured transport.

A Lolite-branded browser desktop with the original Cosmos space interface, apps, games, files, 840 live video wallpapers, and a responsive desktop or browser workspace. Earlier desktop themes remain available.

## Update Log

### Lolite AI — 2026-12-02
- Lolite AI can now generate replies on your device in CPU mode when GPU acceleration is unavailable.
- Set up the model once per browser or installed workspace. The initial download is about 500 MB, and later sessions can reuse the cached model.
- Find Lolite AI in Start search or the App Store. Replies appear as they’re generated, and you can stop a request or retry failed setup.

### Desktop theme redesign — 2026-11-25
- Desktop themes now include distinct app launchers, window controls, and matching wallpapers.
- Switch styles in Home. Use the theme wallpaper switch to return to your own background.

### Workspace themes in Home — 2026-11-25
- Preview desktop themes in Home and apply them in one click.
- Choose Windows XP, macOS, Windows 11, Windows 10, or one of three original styles for your taskbar, menus, and window frames.

### Browser navigation fixes — 2026-11-24
- Ultraviolet, Scramjet, and Sandstone now offer direct browsing with Back, Forward, Reload, and Open in tab.
- Sandstone is available in Browsing Style, with its original renderer available from Original mode.

### Home app redesign — 2026-11-24
- Play a random game, apply a wallpaper, and style your desktop icons from Home.
- Home opens after sign-in and highlights the newest release. Turn off startup Home in Settings → Appearance.

### Lolite OS 6.0 — Real Liquid Glass desktop integration (2026-11-18)
- Added **actual GPU wallpaper refraction to the real Lolite desktop** via a single shared WebGL1 canvas and displaced texture sampling. It covers the taskbar, Start/search panels, quick settings, calendar, and active window titlebar.
- Open **Settings → Appearance → Liquid Glass 6.0** to enable it and adjust quality, refraction, edge thickness and reflections. Existing Glass preference remains respected; no forced default change.
- Optimized for low overhead: **no continuous shader animation**, Balanced GPU canvas capped around 600k pixels, one context, at most 30 FPS during interactions, and no additional video decoder. Removed the legacy always-running desktop glass highlight animation.
- Static live-wallpaper **posters** can refract, but protected remote images/videos may require the ordinary CSS glass fallback; arbitrary games/browser contents are never captured. [Technical details and limitations](docs/LIQUID-GLASS-6.md).


### Liquid Glass WebGL preview and OS performance (2026-11-18)
- Built a **real refractive Liquid Glass shader** in [Lolite UI Lab](https://darby9123-arch.github.io/Lolite-OS/ui-preview/). It renders the lab's wallpaper into a WebGL texture, then bends that texture inside draggable glass lenses, windows, Start menu, taskbar and quick settings.
- Added **Off / Balanced / High**, refraction strength, edge thickness/reflections and an optional wallpaper animation capped at 20 FPS.
- One shared UI Lab WebGL context; Balanced caps at 750k pixels, low-memory/Data Saver at 450k, and no continuous animation by default. Falls back to frosted CSS if WebGL is unavailable.
- Optimised the **existing Lolite OS legacy glass effect** to use no more than two active GPU contexts, fewer pixels and approximately 15 FPS when active; pauses on hidden tabs/Lite Mode. Full refraction of arbitrary live OS content is **not** claimed. [Implementation details](ui-preview/README.md).


### Free Apps, Free Games & No Lolite Wallet — 2026-11-18
- Removed OS-wide virtual currency, app prices, paid store tabs, wallet banners and purchase gates. All App Store listings now have a **FREE** label and install/open without buying anything.
- The Game Store launches its available game versions directly; existing search, artwork, player and server features are unchanged.
- Lolite Quests now tracks completed activities and Academy achievements without awarding currency. The former Market is now **Free Extras**, where shortcuts, mini apps, cosmetics and in-game perks are available without money.
- Legacy purchases and installed-app records are not deleted or reset. Existing Life RP game saves remain intact; its separate roleplaying cash economy still functions within that game.
- Earlier storefront-money release notes below describe historical features **retired by this update**.


### Lolite UI Lab — interactive design preview (2026-11-18)
- Created a standalone interactive [Lolite UI Lab](https://darby9123-arch.github.io/Lolite-OS/ui-preview/) in `ui-preview/`, hosted alongside Lolite OS on GitHub Pages.
- Preview eight UI scenes: desktop, Start menu, windows, Game Store, Lolite Chat, Settings, wallpapers and UI components. Taskbar, Start search, window controls, quick settings, demo Chat and wallpaper selection are interactive.
- Cursor glow follows the pointer **only on selected UI surfaces**, with adjustable intensity, radius, colour and button/card/taskbar targets. Includes Cosmos, Aero and Minimal preview themes.
- The lab stores only its own settings (`loliteUiLabV1`) and does not change the existing OS. Added `tests/ui-preview.test.cjs` and CI checks. [Design lab details](ui-preview/README.md).


### Lolite Clips 3.0 — UI and stability fixes (2026-11-13)
- Rebuilt the Clips interface with its own responsive styling. Fixed broken layouts caused by accidental reuse of Lolite Chat CSS classes, DOM IDs and event selectors.
- Fixed an unresponsive Stop & save button after granting browser capture permission.
- Kept local video URLs and player elements stable while searching, sorting, favouriting and renaming clips; background account refreshes no longer restart local playback.
- Community clips now support loading missing previews individually; sharing displays a clear uploading state.
- Preserved existing locally saved clips and cloud sharing permissions. [Details](docs/LOLITE-CLIPS.md).


### Wallpaper Favourites — 2026-11-12
- Added a heart button to every wallpaper and a **Favourites** gallery category under **Settings → Wallpapers**.
- Save regular, live, embedded, admin-uploaded or custom wallpapers without applying them; favourite the currently active wallpaper too.
- Saved favourites persist locally across reloads and wallpaper catalogue updates. [Guide](docs/LIVELY-WALLPAPERS.md).


### Lolite Clips — 2026-11-12
- Added **Lolite Clips** to the desktop, Cosmos, modern Start menu and App Store (free).
- Press **Alt+Shift+C** to start/stop permissioned gameplay recording. View, download or delete locally stored clips; choose a 15–90 second limit.
- Clips stay private in browser storage until their owner explicitly submits them for sharing.
- Members can upload WebM/MP4 clips up to 20 MB for admin review. Approved clips appear in Community; owners can remove their shared uploads.
- Video files live in private Supabase Storage with row-level permissions. [Clips guide](docs/LOLITE-CLIPS.md).


### Feature Requests — admin replies and Done screenshots (2026-11-12)
- Lolite admins can post dated replies to suggestions, attach screenshots and mark features Done.
- Completed requests remain visible with their reply history, screenshot and final vote count; voting is locked.
- Screenshot files are stored privately in Supabase, with authenticated access and short-lived image links. [Guide](docs/FEATURE-REQUESTS.md).


### Lolite accounts & game activity — 2026-11-11
- Startup sign-in and Settings → Account & activity use the same existing Lolite accounts.
- Desktop settings and uploads are separated by account; small preferences, favourites and measured playtime sync with Supabase.
- Player profiles show activity, most-played games, favourites and longest sessions.
- Game Info → Copy game produces a link that becomes a playable card in Lolite Chat.
- Desktop Discord integration needs the owner’s public Discord application ID. Web-only Lolite cannot access Discord IPC.


### Feature Requests app — 2026-11-11
- Added **Feature Requests** to the desktop, modern Start menu, Spotlight Search, Cosmos desktop and App Store (always free).
- Sign in with your Lolite Chat account to submit suggestions, vote once per approved idea and follow statuses.
- Admins review ideas before publishing and can add progress notes and update request statuses.
- Backed by live Supabase with secure row-level access, private voter identities and server-managed totals.
- [Feature Requests guide](docs/FEATURE-REQUESTS.md).


### Game Store UI cleanup — 2026-11-11
- Reworked existing Game Store cards into a consistent cover + details layout: Play, Info and server selector are always visible, even without hover.
- Fixed layout conflicts between the older compact Store, the 4.1 feature stylesheet and the gallery skin; cards respond to the app window's actual width.
- Restored access to every collection when the window is narrow using a responsive Collection selector.
- Search now updates results without replacing the focused search input for every keystroke; IME composition is handled safely.
- Preserves scrolling during sorting and Load more, while category switches and new searches return to the top.
- Server selection uses a delegated change listener rather than injecting filenames into inline handlers.
- Existing game files, local imports, alternate servers, favourites, purchases and launch functions are unchanged. See `tests/game-store-ui-cleanup.test.cjs`.


### Lolite OS 4.1 — polish and everyday apps — 2026-11-10
- **Desktop icon alignment:** consistent centering for Cosmos PNG app icons, labels and taskbar icons.
- **Game checks:** HEAD method fallback to bounded GET Range, cache freshness fixes and uncertainty-safe handling.
- **Widgets 2.0:** drag to resize widgets, saved sizes and a shared Lolite Music mini-controller.
- **Music 2.0:** locally saved liked songs, shuffle, repeat and playback widget integration.
- **Game Store 3.0:** Info panels with known server health and new sort modes.
- **Lite Mode:** opt-in shell animation reduction and paused live wallpapers, without changing game or audio behavior.
- [Read 4.1 details and verification notes](docs/LOLITE-4-1.md).


### Generated Cosmos PNG app icons installed — 2026-11-10
- Installed **64 selected app PNG icons** and **108 alternative generated designs** in `assets/icons/cosmos/{selected,primary,alternate,space-extra}/`.
- The original generated artwork is optimized to local 128×128 PNG files for desktop, Start menu, taskbar, App Store and mobile launcher speed.
- `core/app-icon-pngs.js` displays these local images and falls back to the existing SVG icons when needed.
- Updated Lolite's browser favicon to the generated Cosmos logo and `icons.html` to display the new PNG pack.
- See `assets/icons/cosmos/manifest.json` for the selected game/app icon filenames and original design references.

### Lolite OS 4.0 — 2026-11-10
- **Game Store health checks:** verify hosted game files, hide confirmed missing entries without treating CORS or offline issues as missing.
- **Spotlight Search (Ctrl + Space):** apps, unlocked games, file names and settings, with keyboard navigation.
- **Taskbar:** context-menu pinning, live window-state previews, and notification-badge support.
- **Windows:** persistent layout memory, four-corner snapping, and three virtual desktops with a taskbar switcher (Ctrl + Alt + 1–3).
- **Hosting Status:** check exact deployed commits on GitHub Pages, Vercel and Railway.
- **Windows installer release:** verified duplicate releases now finish safely without overwriting published installer bytes.
- [Read Lolite OS 4.0 controls and details](docs/LOLITE-4.md).



### What’s New is back — 2026-11-10
- Restored the **What’s New** release notes app as a desktop shortcut and a searchable Start menu app, including in the Lolite Cosmos workspace.
- The latest release cards are shown directly on the Home screen, instead of being hidden inside a collapsed panel.
- Added an **Open What’s New** shortcut under Settings and an optional notification window after a new published release. The last viewed update is remembered locally, so users are only shown each release once.
- The existing update history remains sourced from the README and keeps the original release-note details and feature links.

### Cosmos logo and app icon library — 2026-11-09
- Introduced **34 original multicolour SVG app icons** in `core/app-icon-art.js` without emojis, stock icon fonts or remotely hosted artwork.
- Includes distinct icons for Files, Browser, Scramjet, Games, App Store, Chat, AI, Settings, Paint, Notes, Calculator, Terminal, Clock, Capture, Wallpapers, Academy, Quests, Life RP, Cloud Gaming, Minecraft and utility apps.
- Reworked the **Lolite Cosmos orbital L logo** in `assets/lolite-cosmos-logo.svg`; updated the browser favicon and icon script cache keys.
- Icons inherit the existing Lolite icon API and keep their mappings across the desktop, taskbar, Start menu, App Store, mobile launcher and Cosmos shortcuts. Apps without new artwork still use the existing SVG icon fallback.
- Added a responsive, self-contained **[icon gallery](icons.html)** to review the current vector designs, and `tests/app-icons.test.cjs` for rendering and icon mapping checks.
- All designs are local SVGs. Cosmos gets dark glass tile backing; other desktop themes continue using the existing shared tiles.

### Interactive wallpapers + original MP4 auto-detection — 2026-11-09
- Added **16 new interactive live wallpaper scenes** (gravity wells, magnetic stars, liquid waves, ripple ponds, neon 3D grids, constellations, nebula portals, electric fields and fireflies). The full built-in collection now includes **52 animated wallpapers plus 10 still images**.
- Interactive effects follow pointer movement and respond to clicks on the desktop, with a saved on/off switch and strength slider. Pointer input uses passive document listeners so app controls stay clickable.
- Added automatic discovery for **20 original MP4 filenames** previously provided to the project. Actual files must be published under `assets/wallpapers/videos/` in this repository first; each URL is checked with an HTTP HEAD request and only genuine hosted videos are added to the Videos category. The repository did not have MP4 files at the time of this update; nothing is falsely listed as installed.
- Existing 4K-ready canvas rendering, live wallpaper pause behavior, sound settings, and custom static backgrounds remain intact. [Wallpaper implementation](docs/LIVE-WALLPAPERS-SOUNDS.md).

### Built-in 4K-ready live wallpapers — 2026-11-09
- Rebuilt the Wallpaper Library with **36 original animated scenes** across Space, Nature, City, Neon and Abstract, plus 10 existing still images.
- Animated wallpapers render with one native-resolution Canvas 2D renderer, including **3840×2160** on a 4K desktop. A 16-megapixel safety cap prevents extreme-DPI screens from overloading browser memory; lower Balanced and Performance modes are also available.
- Removed the obsolete browser-local MP4 import workflow, its import/install prompts, and its unused JavaScript module. Selecting a built-in live scene now starts it immediately, without a file picker or third-party video host.
- Previews are lightweight original SVG artwork. Animation pauses when the tab is hidden, Browsing Style is enabled, or Reduce Motion is active. Saved settings and previous wallpaper IDs are preserved or migrated.
- These are **procedurally animated wallpapers**, not hosted MP4 movie clips. No video files are claimed to be installed. [Implementation and tests](docs/LIVE-WALLPAPERS-SOUNDS.md).

### Lolite Cosmos — Original Space Desktop Redesign — 2026-11-05
- **New flagship desktop:** deep-space wallpaper, an original Lolite star mark, Space Grotesk and Plus Jakarta Sans typography, neon-glass floating taskbar, and unified blue/purple window styling.
- **Working live dashboard:** recent apps, five quick-access launchers, system sound controls, browser storage usage, real online/offline status, battery percentage when supported, release notes and a measured FPS readout. Unsupported hardware data is shown as unavailable, not invented.
- **Cosmos Terminal:** a local-only, safe command interface for help, date/time, echo, clearing output and opening Lolite apps.
- **Personalisation:** choose `Lolite Cosmos` in Desktop themes or switch back to other themes. Existing apps, games, chats and files are retained.
- **Performance and accessibility:** static vector wallpaper, reduced-motion support, responsive layouts, and no third-party wallpaper image dependency.


### Actual HTML games in the same browser tab — 2026-11-03
- **No new tabs and no game iframes:** Game Store Play navigates the current tab straight to the selected game's HTML page. Browser Back returns to Lolite.
- When a **GenizyMath** title has a user-installed local package, Play launches the actual stored HTML and its relative JS, image, audio and CSS files via the local game service worker rather than the third-party website.
- **Import HTML**, **Import game ZIP**, and **Import game folder** now use direct-play local packages. Old standalone HTML imports migrate into this system when opened.
- Locally installed HTML pages include a small **↩ Lolite OS** link for returning to the OS in the same tab, while a CSP sandbox prevents imported game scripts from reading Lolite's credentials or storage.
- Games without a local package continue navigating to their original source in the **same tab**, so they are not falsely represented as installed. Nothing from the unlicensed third-party game collections is bulk-copied into the public Lolite repository.
- A full HTML page replaces the desktop in the same browser tab while playing. Keeping the desktop surrounding a separately executing game document would require a frame, contrary to this no-embed mode.

### GenizyMath local game launch integration — 2026-11-03
- GenizyMath's `games/<slug>/index.html` pages are **game-page wrappers containing iframes**, not standalone game bundles. The `iframe/<id>.html` entrypoints often load JavaScript, styles and other assets from external repositories.
- Cover images for GenizyMath entries come from the separate `freebuisness/covers` collection; Lolite continues using those PNG cover URLs, while preserving the GenizyMath category.
- GenizyMath cards now expose an **Install game ZIP** action for complete game packages the user is permitted to install. Imported ZIPs retain the matching catalogue title.
- When a matching local package is installed, the card's normal **Play** action prioritizes the local package. The **Play installed (no embed)** control also launches the game in its own tab.
- Locally installed HTML pages are served through the existing service worker with a **Content-Security-Policy sandbox**, preventing the imported game from reading Lolite's account data. Some games that require same-origin storage may not work under this isolation.
- If a game has no local package installed, its existing direct external game link remains available. No unlicensed third-party game HTML, scripts, or cover assets were copied into the public Lolite repository.

### Direct-launch games and taskbar credits — 2026-11-03
- **External game pages now open in their own browser tab**, not inside an embedded Game Store iframe. This avoids iframe-only focus, pointer-lock, fullscreen and embedding compatibility problems.
- Added a compact **ⓘ Game credits** button to the right-hand taskbar notification area. The credits panel links to the original GenizyMath, Chicken King’s Vault, Mountain Game Games and DAKNUX repositories.
- Preserved the existing game categories and alternate-source server selector. Locally bundled Lolite games continue launching inside Lolite; user-installed local packages retain sandbox isolation.
- This is a direct-page launch improvement, **not** a copy of third-party game code or assets into the repository. Credits acknowledge sources but are not redistribution licences.

### Local HTML game packages — 2026-11-03
- Expanded **Import HTML** into a proper local game import tool: **Import game ZIP**, **Import game folder**, and **My local games** on the Game Store toolbar.
- A user-selected package can include an HTML entrypoint, JavaScript, CSS, images, audio and other relative assets. Files are saved together in **IndexedDB on that device** and loaded through a scoped service worker (only `/core/local-games/` paths).
- Runs imported HTML in a restrictive iframe sandbox without granting its scripts access to Lolite's origin. No external proxy or game-host mirror is enabled.
- Game packages are capped at 90 MB compressed, 150 MB unpacked and 650 files, with path traversal and ZIP expansion checks. Users can open and remove saved packages.
- Removed the per-game automatic external **Save HTML** button: a single remote HTML file does not constitute a complete locally installed game.
- **No third-party game files from GenizyMath, Chicken King’s Vault or Mountain Games were copied into Lolite.** Their existing original-site catalogue links remain unchanged. Only import game files that you own or have permission to use.
- ZIP/folder imports support relative paths inside the package. Games relying on remote servers, absolute URLs, special browser permissions or unsupported codecs may not work entirely offline.

### Chicken King’s Vault and Mountain Games catalogues — 2026-11-03
- Refreshed Chicken King’s Vault from [WanoCapy/ChickenKingsVault](https://github.com/WanoCapy/ChickenKingsVault): **805 catalogue links** checked against the repository, excluding missing, duplicate and unsuitable entries. The old 118-entry source list was replaced.
- Refreshed Mountain Games from [mountain658/mountain658.github.io](https://github.com/mountain658/mountain658.github.io): **100 verified homepage entries**, with original game titles and artwork links.
- Corrected Mountain Games links that previously used a nonexistent `/mnt/` directory; original pages are hosted at the site root.
- Added a dedicated **Mountain Games** category and preserved the existing Chicken King’s Vault, GenizyMath and DAKNUX categories.
- Where a game is shared across providers, Lolite keeps the original sources available through its existing Server selector.
- **No third-party games were downloaded or copied into Lolite.** Games remain on their original hosts; their licence, availability, and network/device policies still apply. Chicken King’s Vault's README says that site is no longer maintained.

### GenizyMath catalogue refreshed from upstream — 2026-11-03
- Updated the GenizyMath category using the 849 game paths in the [GenizyMath GitHub repository](https://github.com/genizymath/genizymath.github.io) and its accompanying published title metadata.
- Replaced the previous 782-entry listing with up-to-date names and **original-site links**, including new and renamed entries.
- Kept existing Lolite game windows, cover fallbacks, and categories; validated all 849 source URL formats and deduplicated repeated game titles.
- **No third-party HTML, scripts, or game assets were copied into Lolite.** These listings still load from the original provider, and network or device restrictions still apply.

### Native Arcade — Play original games without embeds — 2026-11-02
- Added **Native Games** to the Game Store with three original titles: **Pulse Run**, **Neon Paddle**, and **Circuit Snake**.
- These games render directly to Lolite's own Canvas game surface. They use **no iframe**, third-party HTML, proxy, remote game host, or game-specific network requests.
- Added desktop-window controls, mouse/touch and keyboard support, restart, pause and fullscreen, and locally saved personal best scores.
- Native game cards are marked **NATIVE · OFFLINE** and are free to play; other Game Store titles continue to use their original providers.
- Third-party copyrighted games are **not downloaded, duplicated, rehosted or disguised** to get around device/network restrictions. Access to restricted sites still requires the organisation's approval.
- Note: the Lolite OS website itself still needs to be loaded online unless installed/cached separately.

### Game Store loading help — 2026-11-02
- Added a **Game not loading?** button to the game player, explaining the difference between an organisation's "Application Blocked" policy, website iframe restrictions, broken links and game performance issues.
- Shows the game’s selected source and host. Users can copy **game title, source, URL and chosen problem type** to share with an authorised administrator or developer; the report excludes account information.
- Keeps the existing game launch experience and does **not** bypass school, company or network security restrictions. Managed-device blocks still require administrator approval.
- Fixed the game-store script cache version so the new help control loads on the website.

### Lolite OS 3.18.0 — Live videos & soundscape — 2026-10-25
- Added **24 MotionBGS live video wallpapers**: GTA IV/V/VI, Minecraft, cars, anime, space, nature and rainy city scenes. The full collection now has 41 wallpapers, including 32 live options.
- Added wallpaper search, category counts, source links, HD and Data saver quality, playback status and retry. Videos stream from MotionBGS and require internet; the existing 17 local wallpapers remain available offline.
- Only the selected video is loaded. Switching releases its player, and live motion pauses in hidden tabs, Browser style and reduced motion. Failed HD playback tries the published lightweight video once and retains the poster if unavailable.
- Expanded to **36 original system sounds** for windows, snapping, menus, buttons, switches, navigation, files, notes, calculator results, notifications, themes, wallpaper changes and fullscreen. Optional typing and hover sounds have separate switches.
- Added seven sound categories, a complete preview library, saved preferences and master volume/mute. Sound effects are grouped per action, rate limited and capped at 12 voices; game/call audio stays independent.
- Validation: 30 automated tests; all 24 HD sources played in Chromium inside the desktop. See [Live wallpapers & sounds checks](docs/LIVE-WALLPAPERS-SOUNDS.md).

### Lolite OS 3.17.0 — Windows-style desktop — 2026-10-25
- Rebuilt window management: clicking a background app raises it, taskbar buttons minimise and restore, and maximising, dragging, resizing and snapping use the available desktop area correctly.
- Added a centred Start menu with app search, pinned apps and recent apps; a full-width taskbar; Quick settings for sounds and motion; a month calendar; desktop context menu; and Show desktop.
- Added interruptible window opening, closing, minimise/restore and snap transitions. Reduce Motion immediately settles active transitions and disables further motion.
- Startup remembers Desktop or Browser workspace and no longer forces the chooser and Home window on every launch. Home retains the latest theme gallery and uses a compact app dashboard.
- Restored blank Calculator and Quick Notes windows with working arithmetic, keyboard input, saved notes and access to notes from earlier versions.
- Kept the red/charcoal default, existing wallpapers, live scenes, sounds, app icons, app data and alternative themes. Desktop icons select on click and open on double-click; Enter/Space and touch remain supported.
- Validation: 21 automated checks plus Chromium checks of Start/search, taskbar toggling, focus, snapping, both workspace modes, theme switching, notes persistence, calculator results and a 390px layout. See [Desktop refresh checks](docs/DESKTOP-REFRESH.md).

### Lolite OS 3.16.0 — Crimson — 2026-10-25
- A complete red and charcoal interface refresh across Desktop and Browser Lolite, Home, Start, search, window controls, stores, Files, Chat, Academy, Quests and creative tools. Manrope and Sora typography, flatter surfaces, clearer hierarchy and less gradient.
- New **Lolite Crimson** default in both theme pickers. All five earlier layouts in each mode remain available. The upgrade changes presentation preferences once; accounts, files, installed apps and game data are preserved.
- Redesigned local vector app icons with a consistent outline style and muted identifying colours.
- **17 local wallpapers, including 8 live scenes**: embers, city rain, alpine snow, stars, tides, flowing contours, meteors and desert dust. Includes original Crimson Dunes artwork, image uploads, category filters, remembered selections and a motion toggle.
- Live scenes use a single 24 fps capped canvas loop, capped pixel density, and pause in hidden tabs, Browser mode and reduced motion. Existing wallpaper IDs and purchased wallpaper selections still resolve.
- Original system tones for startup, app opening/closing, minimise/restore and notifications. Adjustable volume, mute, and six sound previews; audio begins only after interaction.
- New Settings sections for Appearance, Wallpapers, Sounds, and Motion & cursors. Short app-opening fades replace scaling and bouncy interactions. Removed the duplicate legacy welcome overlay.
- Validation: 8 automated lifecycle/persistence/syntax checks; Chromium UI checks of startup, both layouts, wallpaper selection, sound controls, reload persistence and search. Details: [Crimson notes](docs/CRIMSON.md).

### Lolite UI Refinement — 2026-10-23 (review branch)
- Introduced **Manrope** for OS body/interface text and **Sora** for headings and product identity. Both load from Google Fonts, with system fallbacks.
- Added `core/refined-ui.css`, a shared, presentation-only design layer for Desktop and Browser Lolite, launchers, window chrome, Start, search, notifications, Home, Settings, App Store, Game Store, Files, Chat, Academy, Quests, Paint, Notes, Clock, Terminal, Calculator, wallpaper tools, and browser utilities.
- Removed unnecessary hero decorations, purple-gradient accents, overlapping glass/card effects, excessive corner rounding, and hover movement in common interfaces. Improved type hierarchy, controls, borders, focus visibility, active states, and spacing.
- Integrated matching `games/life-rp/refined.css` into Life RP's separate iframe.
- **Preserves** the five Desktop themes and five Browser themes, apps, accounts, currency, games, storage, message/calling logic, and existing event handlers. No migration or data reset.
- These are code changes in a review branch, not a claim of comprehensive cross-browser/UI testing. Confirm layout and interactions in Firefox/Chromium before merging.


### Lolite Chat — Navigation and Visual Redesign — 2026-10-21
- Rebuilt the Chat interface into a consistent three-column layout: **clearly labeled Chats / Friends / Calls / Profile navigation**, a searchable conversations sidebar, and a focused message reading/composer area.
- Replaced miscellaneous symbols and one-off styling with consistent SVG icons, dark slate surfaces, quieter colours, accessible text, keyboard focus states, consistent button sizing and better spacing.
- Added a practical Chats landing page with recent conversations, **Find Friends**, **Voice Calls** and **New Group** shortcuts.
- Improved the Friends screen with clearer friend requests, people cards and more obvious actions.
- Reworked **Create Group** to select accepted friends using checkboxes instead of typing comma-separated usernames; backend friendship checks remain in place.
- Improved chat headers, search, pinned-message controls, message presentation and Send button; preserved message reactions, reply, edit, delete and read receipts.
- Added layout responsiveness based on **the width of the Lolite Chat window**, including a bottom navigation bar and a Back to Chats control for narrow/mobile windows.
- Distinguished **Join room** (enter without ringing) from **Call** (send incoming-call invitations). Existing notification, account, DM, group and calling backends are unchanged.
- Passed JavaScript syntax validation and UI smoke checks for Chats, Friends, messages and the group picker. Manual device/browser layout testing is still recommended.


### Lolite Chat — Messaging, Groups and Calling Reliability Fix — 2026-10-21
- Fixed a Supabase row-level-security issue where creating a DM or group and asking for the inserted row immediately could fail. The earlier code could not proceed to add chat members, blocking messages and calls.
- Added an atomic authenticated conversation-creation RPC (lolite_create_conversation), which validates friendship and membership and saves the chat with all members in one transaction; failed creations do not leave orphan conversations.
- Updated the Message and Create Group flows to call this RPC and reuse existing DMs.
- Fixed Call Friend to receive the newly created DM's ID directly rather than relying on a sometimes-stale list of chats.
- Granted the missing database permission needed for users to edit their own messages, with existing sender-only row-level security still enforced.
- Re-tested the database under the authenticated role for DM creation, group membership, sending/editing messages, and call invitations, with all temporary test data rolled back.
- Updated Chat asset cache versions so existing browser sessions fetch the repaired code. A full two-browser voice test is still recommended, and some networks may require TURN for WebRTC connectivity.


### Lolite Chat — Visible Voice Calls and Group Calling — 2026-10-20
- Added an always-visible **Voice Calls (☎)** navigation tab in Lolite Chat, including a dedicated Call Friends and Call Groups screen. It is available even when no direct-message conversation is selected.
- Added **Call** actions to friend cards and profiles, and **Call group** to group conversation headers and the Calls screen.
- Added actual cross-account call invitations through secure Supabase tables, with a ringing screen, **Answer** and **Decline**, timeouts and end-call handling.
- Added a floating in-call panel with **Open Chat**, **Mute** and **End Call**; the private WebRTC voice room starts after microphone permission is granted.
- Incoming calls can be received while Lolite OS is open even if the Chat window is not open. Windows/browser notification banners are used when system permission is granted; notifications while Lolite OS is fully closed are not yet supported.
- Fixed voice controls being hidden unless a DM or group was already open. Updated static script versions to refresh cached chat files.
- Connection limitation: WebRTC uses public STUN servers but does not yet have a TURN relay; some restrictive networks may fail to connect.


### Lolite Chat — Voice Rooms, Desktop Notifications & Read Receipts — 2026-10-20
- Added **live WebRTC voice rooms** to private direct messages and group chats, with microphone consent, Join/Leave, Mute, Deafen and participant names. Audio is peer-to-peer; Supabase private Realtime channels exchange connection signals. Some networks require a TURN relay for reliable connections.
- Added a **notifications bell** in the Lolite taskbar for new private messages and incoming friend requests. Notifications include a locally saved inbox, unread counter, Mark all seen, and Clear all.
- Added an **Enable desktop alerts** control; when you grant permission, Lolite can display real system notifications while Lolite is running. Closed-browser push notifications are not included.
- Added persistent, conversation-member-only **Seen by** read receipts for DMs and groups, saved in Supabase only when messages are actually viewed.
- Clicking a person's message name, avatar or friend card opens their profile, with options to **Add friend**, accept an incoming request, or start a private message.
- Chat notifications avoid putting private message text into operating-system notification previews.


### Free & Paid Stores — 2026-10-21
- **39 of 82 actual Game Store titles are now free-to-play**, not demos. Examples include Block Blast, Cookie Clicker, Cut the Rope, Fireboy and Watergirl, Slope, Paper.io, Moto X3M, OvO, Snow Rider, Tiny Fishing, and Pong. The other 43 titles keep their earned-virtual-currency purchase prices.
- The Game Store features a prominent **Free to Play** collection, FREE labels, and **Play for free** actions. Free games launch their actual game windows and do not change the Lolite Dollars wallet; paid games still require a one-time unlock.
- **Calculator and Lolite Paint are now free**, along with Life RP, Lolite Quests, Academy, Chat and Quick Notes. Optional extras such as Wallpaper Editor, AI, Focus Board and Arcade Shelf remain paid.
- The App Store now includes explicit **Free** and **Paid** filters. Uninstalled free apps use **Get** and immediately install at zero cost; paid ones continue to use Buy → Install → Open. Existing purchases and installed apps are preserved.
- Pricing and availability are virtual in-OS unlocks, not external service purchases or paid game licences.

### Lolite Dollars — Paid Game Store & App Store — 2026-10-21
- The **actual Game Store titles now have one-time Lolite Dollar prices** and direct checkout. Buying unlocks the title's real, existing embedded game player; pressing Play or the featured hero before buying cannot launch a paid game. Purchased titles remain accessible through **My Library**.
- Added **Free to Play** and **My Library** store views, ownership badges, price labels, and a live shared Lolite Dollars wallet linked to Lolite Quests. Selected original starter titles remain free.
- Added **price tiers** for different games (for example, Escape Road and Baldi's Basics). The existing Minecraft 1.8 client costs 3,500 **virtual** Lolite Dollars to unlock through the store; this does **not** purchase or grant an official Minecraft licence.
- The **App Store now requires a virtual purchase before installing its paid apps**, and paid apps check their entitlement when opened through desktop shortcuts, search or Start. After purchase, the real installed app launches; uninstallation does not remove ownership and reinstalling is free.
- The App Store offers functional paid apps including **Paint**, **Wallpaper Editor**, **Calculator**, **Lolite AI**, **Focus Board**, and **Arcade Shelf**. Essentials (Life RP, Lolite Quests, Academy, Chat and Notes) remain free.
- **Shared persistent purchases** deduct from the same currency earned through RP jobs, Lolite Quests and Academy lessons. Existing installed App Store apps are grandfathered; recognized previous RP/Quests item purchases also confer the matching entitlement.
- Purchases are entirely **fictional local-game unlocks**, not real payments, online store licences or an authoritative DRM system. Optional RP Online cloud saves can sync this progress when used.
  
### Lolite Quests & Life RP Skill Arcade Update — 2026-10-21
- Added the **Lolite Quests** app to the desktop, Start/Home and App Store; it uses the **same virtual cash balance** as Life RP. There is no real-money billing or new currency.
- Added 7 **active-window use quests** for Quick Notes, Paint, Files, Academy, Game Store, Settings and the App Store. Only foreground time with recent genuine interaction counts (90–180 seconds per quest), and each quest can be claimed once.
- Academy quiz completion now earns **$85 virtual cash per new completed lesson**, plus **$450 per fully completed course**. Previously completed lessons are credited retroactively, with one-time reward bookkeeping to prevent duplicate claims.
- Lolite Quests' **Market** lets players spend this money on virtual Plus/Pro membership unlocks, OS cursor packs, wallpapers, game launcher shortcuts and two new purchasable mini apps: **Focus Board** (working checklist) and **Arcade Shelf** (purchased game launcher hub).
- Replaced Life RP's simple selection-button minigames with **six real Canvas-based challenges**: moving targets, timing locks, rhythm notes, memory flipping, timed kitchen stations and navigable mazes. Players must finish successfully to receive cash and XP; failure pays nothing.
- Added **persistent 1–15 minute cooldowns** after successful jobs, activities and customer work; higher-paying tasks have longer cooldowns. Unfinished or failed tasks do not start a cooldown.
- Made Life RP **Season Pass significantly harder**: 650 season XP per free tier, 1,200 *separate Premium XP* per premium tier. Premium requires Specialist rank, six claimed quests, nine completed shifts, one property, one business, and a one-time $12,000 in-game unlock. Premium XP is earned only through claimed quests after activation, with especially large boosts from harder weekly and story quests.
- Added a **paged battle pass**, claimable/locked tier filters, a compact scrollable RP sidebar and shortcuts to the Quest Board, OS Quests, minigames, jobs and shop.
- Virtual cash saves with RP progress locally and can join its opt-in Life RP Online cloud-save workflow. This is a client-side game economy; it is not an authoritative anti-cheat multiplayer economy.
- Minecraft purchases only unlock a launcher shortcut within Lolite and **do not grant any Minecraft licence**. Previously available games remain accessible outside the virtual shop.

### Lolite Life RP City Update — Hands-On Gameplay, Businesses & Shop — 2026-10-20
- Reworked the **Life RP dashboard** with shortcuts to active gameplay, quests, promotions, businesses, minigames, and the shop.
- Replaced the old two-answer-only shifts with **three randomly selected work scenarios** from an expanded set of almost 100 occupation and industry questions, followed by a playable skill minigame. Completed work still pays virtual cash and resident XP.
- Added **16 playable activities** (12 regular and four member-exclusive) built around memory matching, precision sliders, order assembly, quick visual targets, rhythm sequences and navigation patterns. Mini game accuracy affects payouts; unfinished activities do not pay.
- Added the **City Quest Board** with 12 story quests and rotating daily and weekly tasks. Players must accept, complete, and claim quests to earn virtual cash, resident XP, and seasonal XP.
- Changed the **battle pass** into a 28-day, 18-tier season, with fixed free and premium rewards. **Season XP is earned through quest claims rather than every ordinary shift or minigame.** Premium rewards cost virtual game money only.
- Added **eight rank promotions** with specific requirements for work shifts, activity completions, quests, properties, businesses, XP, and promotion fees. Some careers, businesses, and activities are gated behind progression.
- Added **six player-owned businesses**, each with stock purchases, upgrades, customers served through interactive minigames, reputation milestones and revenue from successfully completed orders.
- Added a **shop** with 18 products, including six Lolite Life RP themes with matching actual Lolite OS wallpapers, cursor packs, house décor/profile titles, and launcher shortcuts for Lolite Pong, Lolite 2048, Lolite Sokoban and the existing Minecraft 1.8 entry.
- Introduced **Lolite Plus** (4,500 virtual coins) and **Lolite Pro** (12,500 virtual coins or an 8,000-coin upgrade from Plus). These are fictional, one-time in-game upgrades; no real payments, subscriptions or billing are involved.
- Expanded **resident profiles** with interactive avatar selection, collected items, wardrobe/equip actions, badges, purchased game launchers and stats.
- **Licensing note:** the Minecraft item only unlocks a shortcut to Lolite's existing launcher. It is not a purchase, license or entitlement to official Minecraft. Existing Lolite apps and Online Mode remain intact.

### Lolite Life RP Online Mode — Private Rooms & Cloud Saves — 2026-10-20
- Added an **Online Mode** tab to the Life RP app, using existing Lolite Chat accounts (no second registration).
- Players can create or join **private code-based multiplayer rooms**, see who's present live, and exchange preset roleplay actions without sharing location or personal contact details.
- Added a temporary **co-op town improvement challenge** and a view of existing accepted Lolite Chat friends for sharing invitations through Chat.
- Added **opt-in cross-device cloud saves** for careers, money, properties, achievements and battle pass. Existing cloud saves offer an explicit choice between loading the cloud copy and replacing it with the local copy.
- Cloud records have per-user database access controls; multiplayer channels require account authentication and an unguessable room code. Offline mode works as before.
- The virtual economy is saved per player; there is currently no shared cash, trading, free-text in-game chat, or persistent 3D world. Cloud save is not an anti-cheat or competitive leaderboard system.

### Lolite Life RP — Jobs, Properties & Season Pass — 2026-10-20
- Launched **Lolite Life RP**, an interactive in-desktop roleplaying game accessible from the desktop, Start menu, Home and App Store.
- Choose from **20 careers** with decision-based two-step shifts and virtual paychecks, plus **12 side activities** with XP and cash rewards.
- Buy, upgrade, and select homes from **10 properties**, with time-based rental earnings that can be collected from a unified virtual wallet.
- Added an **18-tier battle pass** with claimable free rewards and a premium track purchasable with earned *in-game cash only* (no real-money purchases).
- Added daily check-ins, resident missions, level progression, profile/avatar customisation, badges, transaction history and local progress saving.
- Battle pass, cash and properties are purely fictional game features; save data remains local to the device or browser.

### What's New — Live release notes — 2026-10-20
- Replaced the old placeholder announcements on the Lolite Home screen and welcome screen with **real changes** pulled from this README's Update Log.
- Added a modern **What's New** section with dated release cards for recent features like Academy, game artwork repairs, Cloud Gaming and desktop improvements.
- Added an interactive **See all updates** history with full release details and shortcuts to open the feature being described.
- The latest releases refresh from this README when Lolite loads (or from the public GitHub copy if a static host omits the Markdown file). A local set of verified release notes appears if both sources are unavailable.
- Removed outdated claims and stale version text from the Home and welcome content.

### Lolite Academy — Interactive Guide & Courses — 2026-10-20
- Added **Lolite Academy**, a fully integrated educational app, available from the desktop, Start menu, workspace search, Home shortcuts and App Store (Education).
- Added **7 guided courses with 21 practical lessons** covering the desktop, window controls, Game Store/cloud gaming, Files, personalisation, Lolite Chat, and browser troubleshooting.
- Each lesson includes step-by-step instructions, a useful tip, a **Try it in Lolite** button, and an interactive knowledge-check quiz with correct-answer explanations.
- Added lesson completion tracking, **20 XP per completed lesson**, progress bars, achievement milestones, course search and filters.
- Progress is saved **locally on the current device/browser**. No new account or external service is required.
- Academy uses its own responsive styling and a dedicated icon; it doesn't replace existing apps.

### Game cover image fix — 2026-10-20
- Game Store cover cards now start with a distinct, built-in SVG poster for each game, so there is always artwork even if a third-party image host blocks hotlinking or goes offline.
- Verified remote images replace the poster only after loading, and any failed images restore the per-game poster automatically.
- Kept wide images as covers and square logos with a blurred backdrop; added an image observer fallback and refreshed script caching.

### Game Store artwork reliability fix — 2026-10-20
- Repaired the SVG fallback covers so their gradients and background shapes render properly instead of becoming transparent.
- Stopped bulk-loading all remote cover images at once; visible game cards now get priority.
- When a third-party image is unavailable or stalls, Lolite keeps the matching game's own generated cover visible and can retry later.
- Updated the Game Store script cache version to load the fix on GitHub Pages and Vercel.

### 3.15.4 — Complete native installer downloads — 2026-10-18
- Fixed a native response-stream stall while writing installer downloads to disk.
- Added a full-download regression test covering buffering, delayed consumers and installer verification.

### 3.15.3 — Cloud Gaming launcher — 2026-10-19
- Added a dedicated **Cloud Gaming** desktop app with a searchable provider catalogue, favourites and one-click launch buttons.
- Added Cloud Gaming to the desktop, Start menu and Lolite home dashboard with a new themed SVG icon.
- Included official launch points for Xbox Cloud Gaming, NVIDIA GeForce NOW, Boosteroid and Amazon Luna, with account and regional availability notes.
- Cloud gaming runs on each provider's remote servers and opens in its supported browser environment; availability, subscriptions and games depend on the provider.
- The third-party onefile SVG was reviewed but not imported: its cloud gaming feature relies on an external API and API key, and the file alone does not provide streaming servers.

### 3.15.2 — Windows update download redirects — 2026-10-19
- Fixed Electron cancelling GitHub release-asset redirects during update checks and downloads.
- Redirect destinations remain restricted to the official HTTPS release service.
- Extended published-release verification to invoke the installed launcher's actual reinstall command and download through its native network client.

### 3.15.1 — Reliable desktop updates and fresh reinstall — 2026-10-19
- Added **Reinstall latest files**: recheck GitHub, download a fresh verified installer even at the current version, then replace program files while keeping personal data.
- Desktop and launcher startup now check the official release feed; the desktop has direct **Updates** and **README** buttons.
- Added the GitHub README inside the launcher, with refresh, a saved offline copy and safe Markdown rendering.
- Added last-successful-check timestamps, clearer errors, Windows system-proxy networking and stale-download protection.
- Changed Windows release automation to assign a new patch version when application files change, so new source changes reach desktop users.
- Removed Vice City from the game catalogue and featured carousel.

### 3.15.0 — Windows desktop and Lolite Launcher — 2026-10-18
- Added a bundled Electron desktop application and a separate Lolite Launcher entry executable.
- Added native file dialogs, selected-folder import, local fonts and offline file-viewer libraries.
- Added verified GitHub release downloads, pause/resume, stable/beta settings, repair checks and recovery installers.
- Added an NSIS installer with shortcuts and data-preserving upgrades/uninstall, plus Windows build and release automation.
- Desktop signing credentials are optional and never stored in the repository. See the desktop guide for verification status and configuration.

### 3.14.0 — File viewers and Explorer workspace — 2026-10-16
- Added media playback, subtitles, image transforms/export, PDF pages/search, code editing, CSV tables, spreadsheet values, document text previews, fonts and 3D models.
- Added a tempo-aware MIDI parser and basic synthesizer.
- Added worker-based ZIP/TAR/GZ/TGZ inspection/extraction with integrity and path checks.
- Added tabs, Recent, Favorites, recoverable Trash, filters, thumbnails, internal drag/drop and an optional preview/properties pane.
- Optional decoders load on demand; media codec support varies by browser. See [File viewer compatibility](docs/FILE-VIEWERS.md) for exact support and limitations.
- Preserves original files; edits require Save or export. Archive extraction uses a separate destination folder.

### 3.13.0 — Windows-inspired File Explorer — 2026-10-16
- Rebuilt Files with a Windows-style command bar, address breadcrumbs, editable paths, sidebar and status bar.
- Added Details / Large icons views, sorting, folder search, multi-selection, context menus and keyboard shortcuts.
- Added transactional copy, cut, paste, rename and delete, with collision-safe imports and folder-boundary checks.
- Added safe image/text previews, downloads and ZIP extraction into the current folder.
- Fixed the storage API exposure that prevented the previous Explorer module from initializing.
- Files remain stored locally in browser IndexedDB; this does not provide unrestricted access to the computer filesystem.

### 3.12.0 — A unified Lolite interface — 2026-10-16
- Redesigned desktop, full-width taskbar, Start menu and Home dashboard.
- Shared slate surfaces, accent colours, typography and controls across Settings, Files, Game Store, App Store, Chat, AI, browsers and creative tools.
- Refreshed device chooser, mobile surfaces and welcome screen.
- Added visible keyboard focus, labelled window controls, responsive layouts and reduced-motion support.
- Existing app functionality, files, preferences and optional Liquid Glass are preserved.

### 3.11.3 — Firefox search and iframe handling — 2026-10-16
- DuckDuckGo, Google, and Bing prevent their pages from being embedded inside Lolite's standard browser windows.
- When users search or open these sites, Lolite opens a normal browser tab instead of displaying Firefox's "Can't Open This Page" iframe error.
- Added a clean built-in browser home, a clear "Open in a browser tab" fallback, and improved Home, Reload, and Open in tab buttons.
- Both browser apps continue to support ordinary embedded browsing for sites that allow it. The proxy transports remain disabled.

### 3.11.2 — Browser account and fallback fixes — 2026-10-15
- Fixed both browser apps attempting unavailable proxy transports, which could leave blank or failed pages.
- Both browser apps now present standard embedded browsing after signing in with an existing Lolite Chat account, with Open in tab for websites that block embedding.
- Improved account-session error handling. Logging in through Lolite Chat can unlock open browser windows; logging out locks them again.
- **Proxy status:** Scramjet and Ultraviolet transport remains disabled, so this is standard web browsing, not a working proxy.

### 3.11.1 — Shared browser account sign-in — 2026-10-15
- Scramjet and Ultraviolet browser windows now ask for a Lolite Chat username and password before browsing.
- Reused the existing Supabase Auth accounts and registration flow instead of storing passwords in a new database.
- Added a backend account-token verification endpoint and closed the unauthenticated Bare and Wisp transport routes. General-purpose proxies are not enabled on the public host.
- Standard embedded browsing remains available after sign-in on websites that allow it.

### 3.11.0 — Minecraft 1.8 and browser fallback improvements — 2026-10-15
- Changed the Game Store's Minecraft entry to the upstream-hosted EaglercraftX 1.8 client from [Eaglercraft Extras](https://github.com/x8rr/Eaglercraft-Extras). The game opens in a Lolite window using the official hosted client; Lolite does not bundle copyrighted game files.
- Added Minecraft 1.8 shortcuts on the desktop, in the Start menu, Search, and the Phone/Tablet launchers.
- Added normal embedded browsing and an Open in tab option to Scramjet when the proxy runtime is unavailable. Added a corresponding Browse directly fallback to Ultraviolet when its service worker cannot initialize. Standard browsing does not bypass network restrictions and some websites block embedding.
- Kept the existing Minecraft Pocket Edition HTML file in the repository for compatibility, but replaced the visible Store listing with Minecraft 1.8.


### 3.9.8 — Ultraviolet Worker Path Fix — 2026-10-09
- Removed the broken mobile startup chooser and restored direct startup to the normal Lolite desktop.
- Added an Ultraviolet Browser app entry in the desktop and Start menu, with address/search input, home, reload and open-in-tab controls.
- Connected the browser UI to the Ultraviolet runtime assets, correctly named handler/service-worker bundles and Bare proxy endpoint.
- Added clearer runtime diagnostics when the site is running on static hosting without a proxy backend.
- Configured Vercel routes for the static desktop plus Ultraviolet runtime and Bare HTTP proxy endpoints. WebSocket-dependent sites may still require a full Node host.


### 3.9.4 — Local Lolite AI — 2026-10-09
- Replaced shared cloud AI requests with WebLLM running the Qwen2 0.5B model directly in the browser using WebGPU.
- Added a local model setup button and download/loading progress; the model is cached by the browser for later use.
- AI prompts and replies are generated on-device and are no longer sent to the Lolite AI API.
- Requires a WebGPU-compatible browser and enough available device memory; the first model download may take a while.

### 3.9.3 — Free Lolite AI — 2026-10-09
- Removed the paid OpenAI API-key requirement from Lolite AI.
- Connected the server-side AI endpoint to LLM7's keyless free-tier route referenced by the InferenceMesh provider registry.
- Added basic per-instance request throttling and clearer unavailable/rate-limit messages.
- Kept the provider call on the server so no provider credential is exposed in browser code. Free-tier availability and quotas may change.
- The InferenceMesh project itself was not installed as an npm dependency because the package was not resolvable from the npm registry in the deployment environment; this update used its provider route directly.

### 3.9.2 — AI Endpoint Routing Fix — 2026-10-09
- Routed the GitHub Pages Lolite AI client to the live `lolite-os.vercel.app/api/ai` endpoint instead of a nonexistent deployment hostname.
- Confirmed the public API health endpoint responds successfully; AI generation still requires the private `OPENAI_API_KEY` environment variable to be configured in Vercel.

### 3.9.1 — Lolite AI API Repair — 2026-10-09
- Switched Lolite AI to the supported `gpt-4.1-mini` default model while preserving the `OPENAI_MODEL` override.
- Improved API health reporting, timeout handling, provider error messages and empty-response handling.
- Increased the client timeout and prepared the client for a dedicated GitHub-linked Vercel API deployment.
- The Vercel deployment must have `OPENAI_API_KEY` configured in its server-side environment; the key is never stored in the browser.

### 3.9.0 — WebGL Liquid Glass & Browser Cleanup — 2026-10-09
- Removed Lolite Browser and Ultraviolet Browser from the desktop, Start menu, search, App Store and loaded runtime; removed their obsolete client modules.
- Replaced the CSS-only liquid-glass highlight with a WebGL shader rendering animated fluid caustics, refractive-style colour flow and specular edge reflections on windows, panels and taskbar.
- Kept translucent backdrop blur as the live background layer, with a CSS fallback when WebGL is unavailable.
- Connected the WebGL effect to the Liquid Glass setting and Reduce Motion; updated cache versions to 3.9.0.

### 3.8.0 — Real File Explorer — 2026-10-09
- Rebuilt Files with sidebar locations, breadcrumbs, back/forward/up navigation and folder-aware browsing.
- Added nested folders, file creation, uploads into the current folder, search, file-type icons and readable sizes.
- Preserved IndexedDB persistence and ZIP extraction/export while making stored paths behave like folders.
- Updated cache versions and compatibility checker to 3.8.0.

### 3.7.3 — Wallpapers That Actually Apply — 2026-10-09
- Fixed wallpaper selection so saved library wallpapers survive startup instead of being overwritten by the legacy default wallpaper.
- Made all still and animated wallpaper backgrounds clearly visible by removing the nearly opaque desktop overlay that was washing them out.
- Added wallpaper-matched accent colours across the OS, including controls, selection states and focus outlines.
- Preserved each animated wallpaper's motion identity and made pixel wallpapers render as a repeating pattern.
- Updated cache versions and the compatibility checker to 3.7.3.

### 3.7.2 — Premium 3D Brand & App Icons — 2026-10-09
- Rebuilt the Lolite logo finish with layered bevels, a glossy highlight, deeper extrusions and cleaner reflections.
- Refined app icon consistency and the desktop visual style.

