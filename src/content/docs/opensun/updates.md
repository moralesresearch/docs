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
own packages, which come from the signed `[opensun]` repository. Restart after a
kernel or ZFS update. You do not need to reinstall between releases if you are
on 0.2.0 or later. Reinstall a 0.1 system.

## From voltOS to OpenSun OS

OpenSun OS was called voltOS. An installed voltOS system becomes OpenSun OS with
a normal update; you do not need to reinstall. Back up anything important first.

1. Update, and stay connected to the Internet:

   ```sh
   doas pacman -Syu
   ```

2. A one-time converter, `opensun-convert`, then works in the background. It
   renames the `[voltos]` repository and the firmware's boot entry, removes the
   old package names and, on a MATE system, downloads OpenSun. Wait for that
   download: the log then says `mate-to-opensun: OpenSun is downloaded`. If
   `pacman` says it cannot lock the database meanwhile, the converter is still
   using it. This shows what it has done:

   ```sh
   journalctl -u opensun-convert -u opensun-convert-boot
   ```

3. Restart. Before the login screen, it replaces MATE with OpenSun. **That start
   takes longer. Do not switch the computer off.** The converter then removes
   itself.

GNOME Flashback is removed along with MATE. GNOME 3 programs that OpenSun has
its own version of, such as Evince, gedit, Eye of GNOME, File Roller and
Nautilus, are replaced by those versions.

If the download or the switch does not finish, it tries again at a later update
or start. The desktop switch is logged in `/var/log/mate-to-opensun.log`. A
system with GNOME 3 (`gnome-shell`) installed keeps its desktops.

The `voltos-*` packages are now `opensun-*`. Commands such as
`voltos-secureboot` still work, and also answer to `opensun-*` names. These
keep the old name: the boot environment (`zroot/ROOT/voltos`), the host name,
the signing key and the log files. A `[voltos]` repository that points at a
server of your own is left as it is.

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
[Secure Boot](../secure-boot/) on, turn Secure Boot off in the firmware
first.

The menu shows its other keys on screen. Be careful with **Ctrl+R** (roll back):
it destroys everything newer than the snapshot you choose. See the
[ZFSBootMenu documentation](https://docs.zfsbootmenu.org/en/v3.1.x/online/snapshot-management.html)
for details.

## Maintenance that runs by itself

On new installs, and on older ones after they update, the clock is kept in sync
and the ZFS pool is checked (scrubbed) once a month.
