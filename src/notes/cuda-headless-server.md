---
title: "Install CUDA 9 on a server without a display"
permalink: /notes/cuda-headless-server/
description: "Install an NVIDIA driver and CUDA 9.0 without OpenGL files, and run graphical programs with Xvfb."
topic: Machine learning
date: 2018-11-02T00:00:00-04:00
last_modified_at: 2027-01-01T12:00:00-05:00
---

This note records a 2018 setup with CUDA 9.0 and driver 384. For a new machine, follow the [current NVIDIA installation guide](https://docs.nvidia.com/cuda/cuda-installation-guide-linux/).

## Remove the old version

Put your installed version in place of `X.Y`:

```bash
sudo /usr/local/cuda-X.Y/bin/uninstall_cuda_X.Y.pl
sudo /usr/bin/nvidia-uninstall
```

## Install the driver and CUDA

The `--no-opengl-files` option keeps the installer from replacing the system's OpenGL files. Xvfb needs them.

```bash
chmod +x NVIDIA-Linux-x86_64-384.145.run cuda_9.0.176_384.81_linux.run
sudo ./NVIDIA-Linux-x86_64-384.145.run --no-opengl-files
sudo ./cuda_9.0.176_384.81_linux.run --no-opengl-files
```

Add CUDA to your paths. The single quotes matter: they save the variable names, not their current values.

```bash
echo 'export PATH=$PATH:/usr/local/cuda-9.0/bin' >> ~/.bashrc
echo 'export LD_LIBRARY_PATH=$LD_LIBRARY_PATH:/usr/local/cuda-9.0/lib64' >> ~/.bashrc
source ~/.bashrc
```

## Make nvidia-smi start faster

```bash
sudo nvidia-persistenced --persistence-mode
```

## Run graphical programs without a display

**Xvfb** is a display that exists only in memory.

```bash
sudo apt-get install xvfb
xvfb-run -s "-screen 0 1400x900x24" jupyter notebook
```

## Reference

- [Installation steps by 8enmann](https://gist.github.com/8enmann/931ec2a9dc45fde871d2139a7d1f2d78)
