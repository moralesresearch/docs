---
title: Privacy
description: What OpenSun OS turns off so your computer does not report usage.
sidebar:
  order: 7.5
---

OpenSun OS collects nothing, and it turns off what the software it ships would
send by itself. An existing installation gets these settings when it updates.

- **Firefox:** telemetry, studies, settings changed remotely by Mozilla,
  sponsored shortcuts and stories, the address-bar suggestions that go to
  Mozilla, and the crash reporter are off. Firefox says it is "managed by your
  organization" because of this. To change these settings, edit
  `/etc/firefox/policies/policies.json`; updates keep your version. The crash
  reporter is set separately: to turn it back on, add
  `unset MOZ_CRASHREPORTER_NO_REPORT` to `~/.profile`.
- **NetworkManager:** the connectivity check, which asked `ping.archlinux.org`
  for a page every few minutes, is off. To turn it on, put these lines in
  `/etc/NetworkManager/conf.d/connectivity.conf`:

  ```ini
  [connectivity]
  enabled=true
  ```

  Then run `doas systemctl reload NetworkManager`.

## What still uses the network

- Firefox still contacts servers for its features. For example, it looks for
  Wi-Fi login pages, updates its lists of dangerous sites and suggests searches
  as you type.
- The clock is set over the network, and `pacman` contacts its mirrors when you
  run it.
- JupyterLab asks before it fetches news.
- MATLAB and Vivado, if you install them, report usage to their makers. Turn it
  off in MATLAB's Preferences. In Vivado, AMD lets only GOLD licenses turn it
  off (`telemetry_data -disable` in the Tcl Console).
