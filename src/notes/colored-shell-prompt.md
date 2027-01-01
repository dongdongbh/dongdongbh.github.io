---
title: "Color your shell prompt over SSH"
permalink: /notes/colored-shell-prompt/
description: "Turn on a colored Bash prompt and colored ls and grep output on a remote server."
topic: Linux
date: 2019-04-15T00:00:00-04:00
last_modified_at: 2027-01-01T12:00:00-05:00
---

On Debian and Ubuntu, the default `~/.bashrc` already supports a colored prompt. Remove the `#` from this line:

```bash
force_color_prompt=yes
```

If your `~/.bashrc` does not have that line, add these instead:

```bash
# Green user and host, blue folder
PS1='\[\033[01;32m\]\u@\h\[\033[00m\]:\[\033[01;34m\]\w\[\033[00m\]\$ '

alias ls='ls --color=auto'
alias grep='grep --color=auto'
```

Load the change:

```bash
source ~/.bashrc
```
