---
title: "Create and extract archives on Linux"
permalink: /notes/linux-archives/
description: "The tar and zip commands for everyday use, with the meaning of each option."
topic: Linux
date: 2019-04-17T00:00:00-04:00
last_modified_at: 2027-01-01T12:00:00-05:00
---

## Extract

```bash
tar -xvf archive.tar.gz
unzip archive.zip
```

Since version 1.15, `tar` detects the compression format itself when it extracts a file.

## Create

```bash
tar -czvf archive.tar.gz folder/
zip -r archive.zip folder/
```

`tar -cf archive.tar folder/` makes an archive without compression.

## tar options

| Option | Meaning |
| --- | --- |
| `x` | Extract |
| `c` | Create |
| `v` | List files as they are processed |
| `f` | Use the file name that follows |
| `z` | gzip, `.gz` |
| `j` | bzip2, `.bz2` |
| `J` | xz, `.xz` |
