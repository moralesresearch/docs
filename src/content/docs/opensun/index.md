---
title: OpenSun OS
description: What OpenSun OS is, which version these pages describe, and where to start.
sidebar:
  label: Overview
  order: 1
---

OpenSun OS is a desktop operating system based on Arch Linux. It was called
voltOS until December 2026. It has:

- **A desktop in the GNOME 2 style**, with Sun's Nimbus theme from OpenSolaris.
- **A ZFS root file system with boot environments**, so you can
  [roll back an update](/opensun/updates/) from the boot menu.
- **The OpenSolaris graphical installer**, ported to Linux, plus a text installer.
- **Optional [science and engineering tools](/opensun/software/)**, such as
  Octave, Jupyter, R, LC-3 tools and Verilog simulators.

It runs on x86_64 PCs and on 64-bit ARM (AArch64) machines with UEFI. The ARM
version is newer and has had less testing.

:::caution[Version status]
Version 1.0 is not released yet. The newest download is **0.3.0**, a
pre-release that still carries the voltOS name. These pages follow the current
development code, which is heading for 1.0, so some names and screens differ
in 0.3.0. 1.0 is planned for early January 2027.
:::

## Changes planned for 1.0

These are planned but are not described as done on these pages:

- The OpenSun desktop (based on GNOME 2.32) replaces MATE.
- The `voltos-*` packages and commands are renamed to `opensun-*`.

## Where to start

1. [Download and check the ISO](/opensun/download/)
2. [Install it](/opensun/install/)
3. [Learn the desktop](/opensun/desktop/)
4. [Keep it updated, and roll back if needed](/opensun/updates/)

The source code and the issue tracker are at
[github.com/abdonmorales/voltOS](https://github.com/abdonmorales/voltOS).
