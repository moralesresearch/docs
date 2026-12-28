---
title: Experimental features
description: The HFS+ root variant and xnulinux. Not for data you care about.
sidebar:
  order: 10
---

:::danger
Both features on this page are experiments. Do not use them on a machine or with
data you cannot afford to lose.
:::

## HFS+ root variant

A separate ISO flavor installs the system on an HFS+ root file system in place
of ZFS. It is x86_64 only and is not published as a download. Build it from
source on Arch Linux (read the warning on [Build from source](/opensun/building/)
first):

```sh
sudo make iso-hfsplus
```

It journals metadata but not file contents, has no boot environments or
snapshot rollback, and HFS+ cannot store dates past February 2040. See the 0.4.0
notes in
[NEWS.md](https://github.com/abdonmorales/voltOS/blob/main/NEWS.md) for the
full list of limits.

## xnulinux (ARM only)

[xnulinux](https://github.com/AFK-surf/xnulinux) runs macOS's kernel inside
Linux. OpenSun OS only prepares the machine for it. **It has not been booted on
OpenSun OS yet.**

It needs an AArch64 installed system on ZFS, a processor with pointer
authentication, and 16 GB of RAM, about half of which is set aside for it.

```sh
doas pacman -S voltos-xnulinux
doas voltos-xnulinux check     # can this machine run it?
doas voltos-xnulinux enable    # add a separate boot entry
doas voltos-xnulinux next && doas reboot
```

`doas voltos-xnulinux disable` removes it again. Details are in
[docs/xnulinux.md](https://github.com/abdonmorales/voltOS/blob/main/docs/xnulinux.md).
