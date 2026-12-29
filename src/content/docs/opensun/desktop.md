---
title: The desktop
description: The OpenSun desktop, its applications, and how to move from MATE.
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
| Disks | Disks, styled to match |
| Web | Firefox |

Some parts of the original GNOME 2.32 are left out: the application manuals,
Python plugins, the sound recorder, color management in the image viewer, and
processor wake-up statistics in the power tools.

## Moving from MATE

Releases before 1.0 installed MATE. MATE is no longer supported. Updating does
**not** change the desktop of a system that has it, so move it yourself.

Home folders are left alone, but your MATE panel layout and settings do not
carry over. Back up anything important first, and update the system.

1. While the system is running normally, download OpenSun:

   ```sh
   doas pacman -Syu
   doas /usr/lib/voltos/mate-to-opensun download
   ```

   If it says the command is not found, this update has not reached your system
   yet. Stop here and try again later.

2. Log out of MATE. Press **Ctrl+Alt+F3** for a text console and log in there.
3. Stop the login screen and switch:

   ```sh
   doas systemctl stop lightdm
   doas /usr/lib/voltos/mate-to-opensun switch
   ```

4. **Only if** it ends with `this installation now uses OpenSun`, restart:

   ```sh
   doas reboot
   ```

The switch installs OpenSun, checks it, makes it the login session and only then
removes MATE. If it stops with an error, do not restart yet. Read
`/var/log/mate-to-opensun.log` and run `switch` again. If it says OpenSun is not
downloaded, run `download` again first.

If GNOME 3 (`gnome-shell`) is installed, the script leaves your desktops as they
are. Bring the login screen back with `doas systemctl start lightdm`.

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
- There is no window for changing your password. Run `passwd` in a terminal.
