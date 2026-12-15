# Changes

## 1.4.0

Added a quick saved-profile selector, a live gamepad monitor with navigation suspended while testing and an explicit Ko-fi support entry.

## 1.3.3

A confirm or back button held while connecting a controller or switching back to X Play now waits for release. Returning to the window no longer opens or dismisses a dialog by accident. Desktop dependencies have also been updated.

## 1.2.0 preview

Responsive launcher redesign; genuine transparent Xbox photograph with attribution; persistent language and complete launcher copy; focus-contained dialogs and clearer controller/profile state. Voluntary RemTeh Ko-fi support opens the system browser through a restricted local IPC action. Native packaged launch and sandbox/input fixtures passed; real Xbox gameplay remains deferred.

## 1.1.0 candidate

- Keep gamepad polling alive during input throttling; edge-trigger confirm/back and clean up the loop.
- Preserve physical gamepads and release virtual input on focus/visibility/pointer-lock loss.
- Add saved, validated controls profiles and explicit pointer capture.
- Separate local and remote preloads; sandbox renderers and restrict navigation, permissions and IPC.
- Upgrade the pinned Electron runtime, remove unused Capacitor packages, use reproducible lockfile and packaged preload bundles.
- Fix the inherited light-theme styles; use readable controls and focus states.
- Correct site/README platform, release and latency claims; support 360–3840 px layouts.

These source/build checks do not establish actual Xbox gameplay compatibility.
