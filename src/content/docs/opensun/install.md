---
title: Install
description: Boot the install medium and install OpenSun OS to a disk.
sidebar:
  order: 3
---

:::danger
The installer erases the **whole disk** you choose. It cannot install next to
another system on the same disk. Back up anything you need first.
:::

## Before you start

- **A disk of at least 16 GB.** 32 GB or more is better.
- **UEFI firmware.** The x86_64 ISO also starts in BIOS mode, but installing
  needs UEFI.
- **Secure Boot off.** The install medium does not start with it on. You can
  turn it on again after installing. See [Secure Boot](../secure-boot/).
- **An Internet connection**, only if you want the science or engineering tools
  (on 0.3.0, also for the update that brings OpenSun).
  They do not fit on the ISO and are downloaded during installation. The
  desktop is on the ISO, so you can install it offline.

## Start the live desktop

Boot from the USB stick. You get a working desktop without touching your disks,
so you can check that your screen, network and sound work.

## Graphical installer

Open **Install OpenSun OS** (**Install VoltOS** on 0.3.0). It goes through these
screens:

1. Welcome
2. Disk
3. Time zone
4. Locale
5. Users: your account and the optional tool sets
6. Installation
7. Finish

The account you create is the administrator. It uses
[`doas`](../updates/#administrator-commands) to run commands as root.
The root account is locked.

:::note[Installing from 0.3.0]
The Users screen of 0.3.0 also asks for a desktop. Keep the default, MATE.
After installing, [update the system](../updates/#from-voltos-to-opensun-os) and
restart: that replaces MATE with OpenSun.
:::

## Text installer

Use it if the graphical installer does not work on your machine. In the
installer's menu entry choose **Install in Text Mode**, or run this in a
terminal:

```sh
doas opensun-install
```

On 0.3.0 the commands on this page are `voltos-install` and
`voltos-finish-install`.

It asks for the disk, computer name, user name and password, time zone,
language, keyboard layout and optional tools, and shows a summary before it
changes anything.

## If a download failed

The installation still finishes and tells you which tools are missing. Start the
installed system, connect to the Internet and run:

```sh
doas opensun-finish-install
```

The installation log is `/var/log/voltos-install.log`.

## What gets created

| Part | Use |
| --- | --- |
| 1 GiB EFI system partition | ZFSBootMenu, at `/boot/efi` |
| ZFS pool `zroot` | The rest of the disk |
| `zroot/ROOT/voltos` | The system, mounted at `/` (a boot environment) |
| `zroot/home` | Home folders, shared by all boot environments |

The pool uses lz4 compression and an older, portable set of ZFS features.
Systems installed with 0.3.0 or earlier keep the format they have.
