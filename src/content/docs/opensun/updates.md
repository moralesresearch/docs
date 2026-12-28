---
title: Updates and rollback
description: Update with pacman, use administrator commands and undo a bad update.
sidebar:
  order: 5
---

## Administrator commands

OpenSun OS uses `doas` where many systems use `sudo`:

```sh
doas pacman -Syu
```

A small `sudo` command is also installed for scripts that call it. It passes the
common forms to `doas`.

## Update

```sh
doas pacman -Syu
```

This updates both Arch Linux packages (Arch Linux ARM on ARM) and OpenSun OS's
own packages, which come from the signed `[voltos]` repository. Restart after a
kernel or ZFS update. You do not need to reinstall between releases if you are
on 0.2.0 or later. Reinstall a 0.1 system.

## When pacman refuses a new kernel

You may see `breaks dependency 'linux-lts<...' required by zfs-dkms`. This is a
safety check. The new kernel is too new for the ZFS driver, and installing it
would leave the system unable to start. Until an updated `zfs-dkms` is
published, update everything else:

```sh
doas pacman -Syu --ignore linux-lts,linux-lts-headers
```

## Snapshots

Before every pacman transaction, the system takes a snapshot of the running boot
environment. The newest ten are kept, named `pacman-<date>-<time>`. Look for the
`voltos: snapshot` line in pacman's output: if the snapshot fails, pacman warns
and carries on.

```sh
zfs list -t snapshot zroot/ROOT/voltos
```

A snapshot covers the system, not your home folders, which live in
`zroot/home`. It is also on the same disk, so it is **not a backup**.

## Undo a bad update

1. Restart. At the ZFSBootMenu countdown, press **Esc**.
2. Select the boot environment and press **Ctrl+S** to list its snapshots.
3. Select the snapshot from before the update and press **Enter**. This makes a
   full copy of it as a new boot environment and leaves the current one as it
   is. If the disk is short of space, press **Ctrl+X** (clone and promote)
   instead.
4. On the main screen, select the new boot environment and press **Ctrl+D** to
   make it the default. Without this, the next restart starts the broken system
   again.
5. Press **Enter** to start it.

If the snapshot is older than the day you turned
[Secure Boot](/opensun/secure-boot/) on, turn Secure Boot off in the firmware
first.

The menu shows its other keys on screen. Be careful with **Ctrl+R** (roll back):
it destroys everything newer than the snapshot you choose. See the
[ZFSBootMenu documentation](https://docs.zfsbootmenu.org/en/v3.1.x/online/snapshot-management.html)
for details.

## Maintenance that runs by itself

On new installs, and on older ones after they update, the clock is kept in sync
and the ZFS pool is checked (scrubbed) once a month.
