---
title: The desktop
description: MATE, the OpenSun desktop, the applications in each and how to switch.
sidebar:
  order: 4
---

## The two desktops

**MATE** is what the current code installs by default. MATE is the continuation
of GNOME 2, styled with the Nimbus theme.

**OpenSun** is our own build of the GNOME 2.32 desktop on GTK 2. It is not an
official GNOME release. It is planned to replace MATE in 1.0.

**GNOME Flashback (Metacity)** is a fallback session with MATE installs. Pick a
session from the menu on the login screen.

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
| Disks | Disks, styled to match |
| Web | Firefox |

Some parts of the original GNOME 2.32 are left out: the application manuals,
Python plugins, the sound recorder, color management in the image viewer, and
processor wake-up statistics in the power tools.

## Add OpenSun to an installed system

```sh
doas pacman -Syu voltos-gnome2
```

OpenSun and GNOME Flashback cannot both be installed, because they use the same
window manager and panel names. Answer **yes** when pacman asks to remove the
packages OpenSun replaces. Then log out and choose **OpenSun** on the login
screen.

To go back:

```sh
doas pacman -S gnome-flashback metacity
```

pacman offers to remove OpenSun's packages. If OpenSun was chosen during
installation, also remove the setting that makes it the default session, then
pick MATE on the login screen:

```sh
doas rm -f /etc/lightdm/lightdm.conf.d/60-voltos-desktop.conf
```

## Terminal programs

GNOME Terminal uses an older terminal library (VTE). OpenSun OS patches it so
that newer programs display properly: unknown escape sequences are not printed
as text, and 24-bit color shows as the nearest of 256 colors.

## Startup chime

The desktop plays a short chime when your session starts. It is part of OpenSun
OS and there is no setting to change it or turn it off. Your volume and mute
settings still control how loud it is.
