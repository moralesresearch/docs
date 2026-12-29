---
title: Apple disks
description: Read and write HFS+ disks and read APFS disks.
sidebar:
  order: 8
---

```sh
doas pacman -Syu opensun-applefs
```

| File system | Reading | Writing |
| --- | --- | --- |
| HFS+ (Mac OS Extended) | Yes | Only on volumes **without** a journal |
| APFS | Yes | Off by default. Experimental |

The package includes `mkfs.hfsplus`, `fsck.hfsplus`, `mkapfs` and `apfsck`.

:::danger
APFS write support (`-o readwrite`) can corrupt the volume. Use it only on data
you have another copy of.
:::

Disks have stable names under `/dev/disk/by-uuid` and `/dev/disk/by-label`.
