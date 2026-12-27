# 🥽 Sketchy Snake VR ✏️

[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/aunysillyme/sketchy-snake-vr/badge)](https://scorecard.dev/viewer/?uri=github.com/aunysillyme/sketchy-snake-vr)

<p align="center">
  <strong>An immersive 3D spatial sketchbook snake game built in WebXR with Three.js for Meta Quest, Apple Vision Pro, and web browsers.</strong>
</p>

<p align="center">
  <a href="https://aunysillyme.github.io/sketchy-snake-vr/"><img src="https://img.shields.io/badge/Play%20in%20VR-WebXR%20Live-7E22CE?style=for-the-badge&logo=oculus" alt="Play in VR" /></a>
  <a href="https://aunysillyme.github.io/sketchy-snake/"><img src="https://img.shields.io/badge/2D%20Edition-GitHub%20Pages-1D4ED8?style=for-the-badge&logo=github" alt="2D Edition" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-F97316?style=for-the-badge" alt="MIT License" /></a>
</p>

---

## 🎮 Play Instantly

* **🥽 Live WebXR Experience:** [https://aunysillyme.github.io/sketchy-snake-vr/](https://aunysillyme.github.io/sketchy-snake-vr/)
* **🐍 2D Mobile Web Game:** [https://aunysillyme.github.io/sketchy-snake/](https://aunysillyme.github.io/sketchy-snake/)

---

## ✨ Features

* **3D Spatial Sketchbook Arena:** Slither inside an open graph-paper arena with charcoal bounding lines and floating 3D doodles (steaming coffee mugs, golden stars, and floating pulsating orange hearts 🧡).
* **Full WebXR Controller & Haptic Support:** Native thumbstick movement on Meta Quest controllers with tactile vibration feedback on every bite.
* **3D 6-Axis Movement:** Guide the snake horizontally across the grid (`X`/`Z`) and climb into the air or dive down (`Y` elevation).
* **Zero Install Required:** Runs directly in Meta Quest Browser, Apple Vision Pro Safari, and modern desktop/mobile browsers.
* **Built-in Lo-Fi Soundtrack:** Web Audio synthesizer streaming 3 chill tracks (*Blue Lightning ⚡*, *Afterglow 🌅*, *Run Away 🏃‍♀️*).

---

## 🕹️ Controls

| Control | Meta Quest / VR | Desktop / Keyboard |
|---|---|---|
| **Turn Left / Right** | Left Thumbstick (X) | `A` / `D` or `Left` / `Right` |
| **Move Depth** | Left Thumbstick (Z) | `W` / `S` or `Up` / `Down` |
| **Climb UP (Y Axis)** | Right Thumbstick (Up) | `E` |
| **Dive DOWN (Y Axis)** | Right Thumbstick (Down) | `Q` |
| **Orbit Camera** | Head Tracking | Click & Drag Mouse |

---

## 🚀 Local Development

```bash
git clone https://github.com/aunysillyme/sketchy-snake-vr.git
cd sketchy-snake-vr
python3 -m http.server 8080
open http://localhost:8080
```

---

## 📄 License

Licensed under the [MIT License](LICENSE).

---

<p align="center">
  <em>“progress not perfection · duality is architecture 🧡”</em><br>
  <strong>Built with 🧡 by <a href="https://github.com/aunysillyme">Auny</a> (@AunySillyMe)</strong>
</p>

## Common questions

### Which VR headsets work with Sketchy Snake VR?

Sketchy Snake VR is built on WebXR and Three.js, so it runs directly in the browser on Meta Quest (Quest 2, Quest 3, Quest Pro), Apple Vision Pro (visionOS Safari), and standard desktop browsers with no app store install.

### How do I launch VR mode on Meta Quest or Apple Vision Pro?

Open [aunysillyme.github.io/sketchy-snake-vr](https://aunysillyme.github.io/sketchy-snake-vr/) in your headset browser and select the Enter VR button to play inside the 3D sketchbook arena.

### Can I play Sketchy Snake VR without a VR headset?

Yes. You can play directly on a desktop or laptop browser using keyboard controls and mouse orbit, or play the 2D multiplayer edition at [Sketchy Snake](https://github.com/aunysillyme/sketchy-snake).

### What stack is Sketchy Snake VR built with?

It uses Three.js, the WebXR Device API, JavaScript, and Web Audio for spatial sketchbook gameplay under the MIT license.
