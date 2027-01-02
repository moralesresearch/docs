---
title: The desktop
description: The OpenSun desktop, its applications, help, disks and known limits.
sidebar:
  order: 4
---

## OpenSun

OpenSun is our own build of the GNOME 2.32 desktop on GTK 2, with the Nimbus
theme. It is not an official GNOME release. It is the desktop on the ISO and the
one the installer sets up.

Its packages use the same names as parts of GNOME 3, so it cannot be installed
beside GNOME or GNOME Flashback.

## Applications in OpenSun

| Task | Application |
| --- | --- |
| Files and desktop icons | Nautilus |
| Terminal | GNOME Terminal |
| Text editor | gedit |
| Images | Eye of GNOME |
| Documents (PDF) | Evince |
| Archives | File Roller |
| Calculator | gcalctool |
| Processes and resources | System Monitor |
| Screenshots, dictionary, disk usage, file search, logs | GNOME Utilities |
| Disks | Disk Utility (Disks on systems installed with 0.3.0 or earlier) |
| Your picture and password | About Me |
| Help | OpenSun's help window |
| Web | Firefox |

Some parts of the original GNOME 2.32 are left out: Python plugins, the sound
recorder, color management in the image viewer, and processor wake-up statistics
in the power tools.

## Help and About

**Help > Contents** in an application, and **System > Help**, open the original
GNOME 2 manuals in a help window written for OpenSun. The window's own menus are
mostly in English, it cannot print, and its links work with the mouse only.
Disk Utility has no manual yet, so its **Help** menu item does nothing.

**System > About OpenSun** shows information about the desktop.

## Your picture and password

Open **System > Preferences > About Me** to change your picture and password.
The picture shows on the login screen, and a new password also becomes the login
keyring's. About Me was added after the 1.0 Beta ISO was built, so
[update the system](../updates/#update) to get it.

## Disks

The 1.0 Beta installs GNOME 2.32's Disk Utility. A system installed with 0.3.0
or earlier has the newer GTK 3 Disks and keeps it when it updates.

## GNOME 2.32 Disk Utility

This program partitions, formats, encrypts, checks and benchmarks disks and
shows their SMART data. It also manages RAID arrays, including adding disks to grow RAID 4, 5 and 6, and LVM
volume groups.

:::danger
This version of Disk Utility has been tested on virtual disks only, not on real
ones. Back up before you change a disk with it.
:::

Each package replaces the other, so you can switch either way. Answer `y` when
`pacman` asks to remove the other one.

```sh
doas pacman -S gnome-disk-utility2   # GNOME 2.32 Disk Utility
doas pacman -S gnome-disk-utility    # GTK 3 Disks
```

## Moving from MATE

Older releases installed MATE, which is no longer supported. You do not have to
move by hand: [updating the system](../updates/#from-voltos-to-opensun-os)
replaces MATE with OpenSun at the next start. Home folders are left alone, but
your MATE panel layout and settings do not carry over.

## Terminal programs

GNOME Terminal uses an older terminal library (VTE). OpenSun OS patches it so
that newer programs display properly: unknown escape sequences are not printed
as text, and 24-bit color shows as the nearest of 256 colors.

## Startup chime

The desktop plays a short chime when your session starts. It is part of OpenSun
OS and there is no setting to change it or turn it off. Your volume and mute
settings still control how loud it is.

## Known limits

- High-resolution screens are not scaled automatically. Make text larger in
  **System > Preferences > Appearance > Fonts > Details** (Resolution).
- The Mouse preferences have no tap-to-click setting for touchpads.
- There is no menu editor.
