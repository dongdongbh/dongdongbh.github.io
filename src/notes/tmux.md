---
title: "Set up tmux"
permalink: /notes/tmux/
description: "Install tmux, add plugins and find a cheat sheet."
topic: Linux
date: 2018-11-02T00:00:00-04:00
last_modified_at: 2027-01-01T12:00:00-05:00
---

**tmux** keeps terminal sessions running after you disconnect, which is useful for long jobs on a server.

## Install

```bash
sudo apt install tmux
touch ~/.tmux.conf
```

## Keep a job running

```bash
tmux new -s train
tmux attach -t train
```

The first command starts a session named `train`. Press `Ctrl+b`, then `d`, to leave it running. The second command returns to it.

## Add plugins

1. Install the [tmux plugin manager](https://github.com/tmux-plugins/tpm).
2. Add [tmux-yank](https://github.com/tmux-plugins/tmux-yank) to copy text to the system clipboard.

## References

- [tmux shortcuts and cheat sheet](https://gist.github.com/MohamedAlaa/2961058)
- [A ready-made tmux configuration](https://github.com/gpakosz/.tmux)
