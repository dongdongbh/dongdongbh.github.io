---
title: "Jupyter and TensorBoard over SSH"
permalink: /notes/remote-jupyter-tensorboard/
description: "Open Jupyter and TensorBoard from a remote server in your own browser, directly or through a jump host."
topic: Remote access
date: 2018-11-02T00:00:00-04:00
last_modified_at: 2027-01-01T12:00:00-05:00
---

Keep both tools listening only on the server and reach them through an SSH tunnel. You then need no open ports and no public password.

## Start the tools on the server

```bash
jupyter notebook --no-browser --port=8889
tensorboard --logdir=runs --host=localhost --port=6006
```

`runs` is a relative path, so start TensorBoard from the folder that contains it.

## Open the tunnel

If you can reach the server directly, run this on your computer:

```bash
ssh -N -f -L 8889:localhost:8889 -L 6006:localhost:6006 USER@SERVER_IP
```

If you need a jump host, add it with `-J`:

```bash
ssh -N -f -J USER@JUMP_IP -L 8889:localhost:8889 -L 6006:localhost:6006 USER@SERVER_IP
```

Then open `http://localhost:8889` for Jupyter and `http://localhost:6006` for TensorBoard. Jupyter asks for the token it printed when it started.

## Save the tunnel

Add it to `~/.ssh/config` and start it with `ssh -f -N ml-tools`. The `jumper` entry is described in [SSH through a jump host](/notes/ssh-jump-host/).

```text
Host ml-tools
    HostName SERVER_IP
    User USER
    ProxyJump jumper
    LocalForward 8889 localhost:8889
    LocalForward 6006 localhost:6006
```

## Without an account on the jump host

Sometimes the jump host already forwards one of its ports to SSH on the server. If that port is 12345, connect to it with your server account:

```bash
ssh -f -N -L 9988:localhost:9600 -p 12345 SERVER_USER@JUMP_IP
```

A service on server port 9600 is now at `http://localhost:9988`.

To reach many ports, open a SOCKS proxy instead. A **SOCKS proxy** sends your browser's traffic through the server.

```bash
ssh -f -N -D 9988 -p 12345 SERVER_USER@JUMP_IP
```

Set your browser's SOCKS5 proxy to `127.0.0.1:9988`.

## Stop a tunnel

Find the background process, then stop it by its number:

```bash
pgrep -af 'ssh.*-N'
kill PROCESS_ID
```
