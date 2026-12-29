---
title: Troubleshooting
description: Common problems, known issues and how to report a bug.
sidebar:
  order: 11
---

| Problem | What to do |
| --- | --- |
| The install medium does not start, or shows a blue "MOK management" screen | Turn [Secure Boot](../secure-boot/) off |
| Installer says it needs UEFI | Start the medium in UEFI mode, not BIOS or legacy mode |
| The science or engineering tools (or, on 0.3.0, GNOME 2.32) are missing after installing | Connect and run `doas voltos-finish-install` |
| `breaks dependency 'linux-lts<...'` | [Hold the kernel back](../updates/#when-pacman-refuses-a-new-kernel) |
| Text is very small on a high-resolution screen | [Raise the font resolution](../desktop/#known-limits) |
| Disks cannot format NTFS | On an older installation, run `doas pacman -S ntfsprogs` |
| Still on MATE after updating | [Move to OpenSun](../desktop/#moving-from-mate) |
| An update broke something | [Start from a snapshot](../updates/#undo-a-bad-update) |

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
