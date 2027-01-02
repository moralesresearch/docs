---
title: Troubleshooting
description: Common problems, known issues and how to report a bug.
sidebar:
  order: 11
---

| Problem | What to do |
| --- | --- |
| The install medium does not start, or shows a blue "MOK management" screen | Turn [Secure Boot](../secure-boot/) off |
| The 1.0 Beta installer fails while setting up the disk | Unmount every part of that disk in the file manager, then install again. The failed attempt may already have erased the disk |
| `pacman` says it is "unable to lock database" after moving from voltOS | Wait for the [converter](../updates/#from-voltos-to-opensun-os) to finish. If no `pacman` is running, run `doas rm /var/lib/pacman/db.lck` |
| Installer says it needs UEFI | Start the medium in UEFI mode, not BIOS or legacy mode |
| The science or engineering tools are missing after installing | Connect and run `doas opensun-finish-install` (`voltos-finish-install` if not updated since 0.3.0) |
| `breaks dependency 'linux-lts<...'` | [Hold the kernel back](../updates/#when-pacman-refuses-a-new-kernel) |
| Text is very small on a high-resolution screen | [Raise the font resolution](../desktop/#known-limits) |
| Disks cannot format NTFS | On an older installation, run `doas pacman -S ntfsprogs` |
| Still on MATE after updating | Stay online for a while, then restart. [See how the switch works](../updates/#from-voltos-to-opensun-os) |
| Panels are in disorder, or the clock moved | [Reset the panels](#reset-the-panels) |
| The network icon does not show that there is no Internet | Expected: the [connectivity check is off](../privacy/) |
| An update broke something | [Start from a snapshot](../updates/#undo-a-bad-update) |

## Reset the panels

An update keeps the panels in order when the screen size changes, but a layout
that was already scrambled stays saved. Run this once, as yourself (no `doas`).
It puts the panels back to their defaults and removes anything you added to
them:

```sh
pkill -STOP gnome-panel; gconftool-2 --recursive-unset /apps/panel; pkill -KILL gnome-panel
```

## Known limits

- Real-hardware testing is limited so far, and ARM has mainly been tested in
  QEMU.
- Installing takes a whole disk.
- Secure Boot does not lock down the running kernel.
- Server services are experimental.

## Report a bug

Open an issue at
[github.com/abdonmorales/voltOS/issues](https://github.com/abdonmorales/voltOS/issues).
Include the ISO's file name, your computer model, what you did and what
happened. For installer problems, attach `/var/log/voltos-install.log`. Only root
can read it, so use `doas cat`. Check it for anything private before you post it.
