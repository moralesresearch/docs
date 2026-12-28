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
  turn it on again after installing. See [Secure Boot](/opensun/secure-boot/).
- **An Internet connection**, if you want the OpenSun desktop or the science or
  engineering tools. They do not fit on the ISO and are downloaded during
  installation. Without a connection you get MATE and nothing else.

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
5. Users: your account, the desktop, and the optional tool sets
6. Installation
7. Finish

The account you create is the administrator. It uses
[`doas`](/opensun/updates/#administrator-commands) to run commands as root.
The root account is locked.

### Choosing the desktop

MATE is the default in the current code. The other choice is **OpenSun (based
on GNOME 2.32)**, which 0.3.0 calls **GNOME 2.32**. See
[The desktop](/opensun/desktop/).

## Text installer

Use it if the graphical installer does not work on your machine. In the
installer's menu entry choose **Install in Text Mode**, or run this in a
terminal:

```sh
doas voltos-install
```

It asks for the disk, computer name, user name and password, time zone,
language, keyboard layout, desktop and optional tools, and shows a summary
before it changes anything.

## If a download failed

The installation still finishes, with MATE, and tells you what is missing.
Start the installed system, connect to the Internet and run:

```sh
doas voltos-finish-install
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
