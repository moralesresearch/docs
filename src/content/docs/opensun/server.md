---
title: Server services
description: Web, database, mail, RADIUS and chat services (experimental).
sidebar:
  order: 9
---

:::caution[Experimental]
OpenSun OS follows Arch Linux's rolling updates, which are not held back for
servers. Check your services after every update, and do not rely on this for
important work.
:::

The set follows the services of OS X Server 3.0.2, using current packages:

```sh
doas pacman -Syu opensun-server
```

Nothing is started for you. Enable only what you need.

| Service | How to start it |
| --- | --- |
| Web (Apache) | `doas systemctl enable --now httpd` |
| PostgreSQL | `doas -u postgres initdb -D /var/lib/postgres/data`, then `doas systemctl enable --now postgresql` |
| Mail (Dovecot) | Configure `/etc/dovecot`, then `doas systemctl enable --now dovecot` |
| Spam and virus filtering | `doas freshclam` (downloads the virus database), then `doas systemctl enable --now clamav-freshclam clamav-daemon spamassassin` |
| RADIUS | `doas systemctl enable --now freeradius` |
| Chat (XMPP) | See below |

For Apache bandwidth limits, add `Include conf/extra/mod_bw.conf` to
`/etc/httpd/conf/httpd.conf`.

## Chat

ChatServer is Apple's XMPP server, based on jabberd2.

1. Set your domain in `/etc/jabberd/sm.xml` and `/etc/jabberd/c2s.xml`.
2. Allow a user: `doas gpasswd -a <user> chat`
3. Start it: `doas systemctl enable --now chatserver.target`
