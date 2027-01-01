---
title: "SSH through a jump host"
permalink: /notes/ssh-jump-host/
description: "Reach a server that is only visible from another machine, with SSH config, port forwarding and sshfs."
topic: Remote access
date: 2018-11-02T00:00:00-04:00
last_modified_at: 2027-01-01T12:00:00-05:00
---

A **jump host** is a machine you can reach from outside that can also reach the private server. These examples use three names:

- `JUMP_IP`: the jump host.
- `SERVER_IP`: the private server, as seen from the jump host.
- `USER`: your account on both machines.

## Set up SSH keys

Create a key once. Then copy it to each machine you want to log in to.

```bash
ssh-keygen
ssh-copy-id USER@JUMP_IP
```

You can also append your public key to `~/.ssh/authorized_keys` on the server by hand.

## Connect in one step

Add both machines to `~/.ssh/config`:

```text
Host jumper
    HostName JUMP_IP
    User USER

Host gpu-server
    HostName SERVER_IP
    User USER
    ProxyJump jumper
```

Every SSH tool can now use the short name:

```bash
ssh gpu-server
scp file.txt gpu-server:path/to/file.txt
ssh-copy-id gpu-server
```

OpenSSH versions before 7.3 do not have `ProxyJump`. Use this line instead:

```text
ProxyCommand ssh -q jumper nc -q0 SERVER_IP 22
```

## Forward a port

This command makes the server's SSH port available as port 2222 on your computer:

```bash
ssh -N -f -L 2222:SERVER_IP:22 USER@JUMP_IP
ssh USER@localhost -p 2222
```

`-L` forwards a local port, `-N` runs no remote command and `-f` moves SSH to the background.

## Reuse one connection

Reusing an open connection makes later logins faster. Create a folder for the sockets:

```bash
mkdir -p ~/.ssh/tmp
```

Then add these lines at the start of `~/.ssh/config`:

```text
ControlMaster auto
ControlPath ~/.ssh/tmp/%h_%p_%r
```

## Mount a remote folder

```bash
mkdir -p ~/remote
sshfs gpu-server:/home/USER ~/remote
```

Unmount it when you finish:

```bash
fusermount -u ~/remote
```

Be careful with mounting the folder from `/etc/fstab`: your computer may hang at startup if the network is down.

## Expose a server port on the jump host

If you administer the jump host, `iptables` can pass its port 12345 to SSH on the private server. `WAN_INTERFACE` is the outside network card, such as `eth0`.

```bash
iptables -t nat -A PREROUTING -p tcp -i WAN_INTERFACE --dport 12345 -j DNAT --to-destination SERVER_IP:22
iptables -A FORWARD -p tcp -d SERVER_IP --dport 22 -m state --state NEW,ESTABLISHED,RELATED -j ACCEPT
```

The first rule rewrites the destination address. The second lets the packet through. This works when the private server uses the jump host as its default gateway, which you can check with `ip route`.

## Reference

- [OpenSSH cookbook: proxies and jump hosts](https://en.wikibooks.org/wiki/OpenSSH/Cookbook/Proxies_and_Jump_Hosts)
