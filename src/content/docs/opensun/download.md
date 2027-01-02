---
title: Download and verify
description: Get an OpenSun OS ISO, check its signature and write it to a USB stick.
sidebar:
  order: 2
---

## Get the files

Go to the [releases page](https://github.com/abdonmorales/voltOS/releases) and
pick the newest version release (a tag starting with `v`). That is now
[1.0 Beta](https://github.com/abdonmorales/voltOS/releases/tag/v1.0.0-beta1),
marked as a pre-release. The releases named
`repo-x86_64` and `repo-aarch64` hold update packages, not installers.

| For | ISO name |
| --- | --- |
| PCs with Intel or AMD processors | `...-x86_64.iso` |
| 64-bit ARM machines with UEFI | `...-aarch64.iso` |

ISOs are named `opensun-os-<date>-<arch>.iso`.

Also download:

- `SHA256SUMS` and `SHA256SUMS.asc` (x86_64), or `SHA256SUMS-aarch64` and
  `SHA256SUMS-aarch64.asc` (ARM)
- `voltos-signing-key.asc`

## Verify the download

Releases are signed with this key. The key keeps its original name.

```text
5580 7487 EFAB 5F26 D4A3  2EFF 48A0 A16B EDE3 47A7
VoltOS Package Signing Key 2026
```

Show the key and compare its fingerprint with the one above before you import it:

```sh
gpg --show-keys voltos-signing-key.asc
gpg --import voltos-signing-key.asc
```

Then check the signature and the checksum (use the `-aarch64` files for ARM):

```sh
gpg --verify SHA256SUMS.asc SHA256SUMS
sha256sum --check --ignore-missing SHA256SUMS
```

You should see `Good signature`, a `Primary key fingerprint` line that matches
the fingerprint above, and `OK` next to the ISO's name. A warning that the key
is not certified is expected. If the signature, fingerprint or checksum is wrong,
delete the files and download them again.

On macOS, use `shasum -a 256 --check --ignore-missing SHA256SUMS` for the
checksum.

## Write it to a USB stick

Any image writer works. On Linux or macOS you can also use `dd`.

:::danger
`dd` overwrites the whole target without asking. Check the device name twice
(`lsblk` on Linux, `diskutil list` on macOS) before you run it.
:::

```sh
# Linux: replace /dev/sdX with your USB stick
sudo dd if=opensun-os-<date>-x86_64.iso of=/dev/sdX bs=4M status=progress conv=fsync

# macOS: replace N with your USB stick's disk number
diskutil unmountDisk /dev/diskN
sudo dd if=opensun-os-<date>-x86_64.iso of=/dev/rdiskN bs=4m
```

## Try it in a virtual machine

You can boot the ISO in VirtualBox or QEMU. Turn on **EFI** in the virtual
machine's settings if you want to install, because installing needs UEFI.

On a Mac, the source repository has a script that opens QEMU with sound
(`brew install qemu` first):

```sh
# ARM. Keep "aarch64" in the disk's name: the script picks the processor from it.
tools/mac-qemu.sh <file>-aarch64.iso opensun-aarch64.qcow2   # start the ISO, install
tools/mac-qemu.sh opensun-aarch64.qcow2                      # start the installed system
```

On Apple silicon, use the ARM ISO. The x86_64 ISO is emulated there and is slow.

Next: [install it](../install/).
