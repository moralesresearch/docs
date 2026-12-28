---
title: Build from source
description: Build the packages and ISO, and test them in QEMU.
sidebar:
  order: 12
---

```sh
git clone https://github.com/abdonmorales/voltOS
cd voltOS
```

## On Arch Linux

```sh
sudo tools/install-build-deps.sh
sudo make iso            # packages, then the ISO in out/
make smoke               # start the live desktop in QEMU (UEFI)
make smoke-install       # unattended install, then start the installed system
```

## On another Linux system with Docker

```sh
make docker-iso
```

## For ARM

On an AArch64 Linux host, or x86_64 with `qemu-user-static` binfmt support:

```sh
sudo tools/alarm-buildroot.sh /var/tmp/alarm
sudo tools/alarm-chroot.sh /var/tmp/alarm 'cd /voltos && tools/build-packages.sh && tools/build-iso.sh'
```

Without `/dev/kvm`, QEMU works but the desktop is slow.

## Publishing a change

A package that is already published is never replaced. To ship a change, raise
the package's `pkgver` or `pkgrel`.

## Unattended install

Starting the live medium with `voltos.autoinstall=/dev/DISK` installs to that
disk **without asking**, with user `volt` and password `volt`.

:::danger
This erases the disk and creates a well-known password. It is for automated
tests and controlled deployments only. Change the password immediately.
:::

The repository's
[README](https://github.com/abdonmorales/voltOS#readme) covers the layout of the
source, signing keys and CI.
