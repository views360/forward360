# Forward360

Position, orient and publish 360° photos to Google Street View: a single photo, a whole sequence, or frames extracted from a 360° video.

**▶ Use it now: [views360.github.io/forward360](https://views360.github.io/forward360/)**. Nothing to install, and it works on computers, tablets and phones.

## What it does

- **Load** a single 360° photo or a whole sequence of 360° JPGs (2:1 equirectangular).
- **Position** each photo on a satellite or street map, and drag pins to fine-tune.
- **Orient** each photo by setting its forward view, so Street View opens facing the way you were travelling. For a sequence, *Aim all at next pin* sets a starting direction for every photo in one click.
- **Check** your photos with a 360° viewer, map view cone, Street View-style arrows and a metadata inspector.
- **Save** updated JPGs with correct GPS, heading and 360° (GPano) tags, one at a time or as a zip.
- **Publish** straight to Google Street View, linking photos into a connected path and joining them to photos you published before. Then check, re-link or delete them in **My Street View photos**.

Your photos stay on your device until you choose to publish them. Publishing goes straight from your browser to Google, with no server in between. See the [privacy policy](https://views360.github.io/forward360/privacy.html).

## Desktop version: extract photos from a 360° video

Extracting geotagged photos from a 360° video and its GPX track uses FFmpeg on your computer, so it needs the desktop version:

1. Download **[Forward360-desktop.zip](https://views360.github.io/forward360/Forward360-desktop.zip)** and unzip it.
2. Install [Python 3.7+](https://www.python.org/downloads/) or [Node.js 14+](https://nodejs.org/) if you don't already have one of them, and set up FFmpeg as described in the included `README.txt`.
3. Double-click `Windows_Start_Forward360.bat` (Windows) or `Mac_Start_Forward360.command` (Mac).

The desktop version does everything the website does, plus video extraction.

## Support

Forward360 is free. If it's useful to you, you can [buy me some juice 🧃](https://buymeacoffee.com/kelvinahill).

Found a problem or have an idea? [Open an issue](https://github.com/views360/forward360/issues).

## Licence

Forward360 is free software under the [GNU Affero General Public License v3.0](LICENSE). It uses [three.js](https://threejs.org/) (MIT), [Leaflet](https://leafletjs.com/) (BSD-2-Clause) and [JSZip](https://stuk.github.io/jszip/) (MIT), and the desktop version uses [FFmpeg](https://ffmpeg.org/), which you install separately.

“Google”, “Street View” and “Google Maps” are trademarks of Google LLC. Forward360 is not made or endorsed by Google.
