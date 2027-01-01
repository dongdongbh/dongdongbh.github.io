---
title: "Small Linux and Git fixes"
permalink: /notes/linux-git-fixes/
description: "Fix a missing apt key, set a DNS server, keep a command running after logout and push to several Git remotes at once."
topic: Linux
date: 2018-11-05T00:00:00-05:00
last_modified_at: 2027-01-01T12:00:00-05:00
---

## Fix NO_PUBKEY in apt update

Use the key number from the error message:

```bash
sudo apt-key adv --keyserver keyserver.ubuntu.com --recv-keys KEY_ID
```

`apt-key` is deprecated. On newer releases, save the key in `/etc/apt/keyrings/` and name it with `signed-by` in the repository entry.

## Set a DNS server with resolvconf

Use this on systems that manage DNS with `resolvconf`. Add `nameserver 8.8.8.8` to this file:

```bash
sudo vim /etc/resolvconf/resolv.conf.d/base
```

Then apply the change:

```bash
sudo resolvconf -u
```

## Keep a command running after logout

```bash
nohup /path/to/script.sh > /dev/null 2>&1 &
```

`nohup` lets the command survive when your terminal closes. The rest discards its output and runs it in the background. To see the output later, replace `/dev/null` with a file name.

## Push to several Git remotes at once

Create one remote with two push addresses:

```bash
git remote add all git@github.com:USER/REPO.git
git remote set-url --add --push all git@github.com:USER/REPO.git
git remote set-url --add --push all USER@SERVER:/srv/git/REPO.git
git remote -v
```

`git push all` now sends your commits to both. Add the first address again as shown, because the first `--push` address replaces the default one.
