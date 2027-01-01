---
title: "Record your Linux screen with FFmpeg"
permalink: /notes/screen-recording-ffmpeg/
description: "FFmpeg commands to record an X11 screen, add system sound and compress the result to MP4."
topic: Linux
date: 2018-11-05T00:00:00-05:00
last_modified_at: 2027-01-01T12:00:00-05:00
---

These commands need an X11 desktop. They do not record a Wayland session.

## Record the screen

```bash
sleep 5; ffmpeg -y -f x11grab -s 1920x1080 -framerate 30 -i :0 \
  -vf 'setpts=(RTCTIME-RTCSTART)/(TB*1000000)' \
  -c:v libx264 -profile:v high444 -preset:v veryfast -qp:v 0 -pix_fmt yuv444p \
  screencast.mkv
```

- `sleep 5` gives you time to prepare the screen.
- `-s` is your screen resolution.
- `-i :0` is the display. Check yours with `echo $DISPLAY`.

## Add sound

List the sound sources:

```bash
pactl list | grep -A2 'Source #'
```

A name that ends in `.monitor` is the sound your computer plays. Put the name you want in place of `SOURCE_NAME`:

```bash
sleep 5; ffmpeg -y -f x11grab -s 1920x1080 -framerate 30 -i :0 \
  -f pulse -i SOURCE_NAME \
  -vf 'setpts=(RTCTIME-RTCSTART)/(TB*1000000)' -af asetpts=N/SR/TB,apad -shortest \
  -c:v libx264 -profile:v high444 -preset:v veryfast -qp:v 0 -pix_fmt yuv444p \
  -c:a flac screencast.mkv
```

## Compress to MP4

```bash
ffmpeg -i screencast.mkv -movflags +faststart \
  -c:v libx264 -profile:v high -level:v 4.1 -preset:v veryslow -b:v 4096k -pix_fmt yuv420p \
  -c:a aac -b:a 256k my_screencast.mp4
```

`-movflags +faststart` moves the index to the start of the file, so online playback begins sooner.

## Reference

- [Brilliant Place](https://m13253.blogspot.com/)
