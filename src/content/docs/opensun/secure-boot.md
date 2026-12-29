---
title: Secure Boot
description: Start the install medium with Secure Boot off, then turn it on with your own keys.
sidebar:
  order: 6
---

## Starting the install medium

Turn Secure Boot **off** in your firmware settings. The install medium is not
signed, so firmware with Secure Boot on refuses to start it.

The older 0.3.0 ISO behaves differently: with Secure Boot on it can stop at a
blue "MOK management" screen. Turning Secure Boot off skips that too.

## Turn it on for an installed system

You can use Secure Boot with keys that you own. Microsoft's certificates are
enrolled next to them, so other systems and graphics card firmware keep working.

1. In the firmware settings, choose **Reset to Setup Mode** (or **Clear all
   Secure Boot keys**). Leave Secure Boot disabled.
2. Start OpenSun OS and run:

   ```sh
   doas opensun-secureboot enable
   ```

   On a system not updated since 0.3.0, the command is `voltos-secureboot`.

3. Restart, turn Secure Boot on in the firmware, and start normally.

Updates to the kernel and ZFSBootMenu are signed again automatically. Check the
state at any time with:

```sh
doas opensun-secureboot status
```

If you later go back to a [snapshot](../updates/#undo-a-bad-update) from
before you turned Secure Boot on, turn Secure Boot off in the firmware first,
then repeat these steps. That snapshot has no signing keys.

## What it does not protect

The firmware checks ZFSBootMenu. OpenSun OS does not turn on kernel lockdown,
so do **not** rely on ZFSBootMenu refusing to start an unsigned kernel.
