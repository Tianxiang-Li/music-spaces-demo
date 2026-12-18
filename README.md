# Music Spaces · 音乐空间

**[Open the interactive demo](https://tianxiang-li.github.io/music-spaces-demo/)** · English / 中文 · No sign-in

A bilingual workspace for music teachers, designed and built by [Tianxiang Li](https://github.com/Tianxiang-Li).

![Music Spaces showing a selectable floor plan and the Orchestra Hall equipment list](docs/overview.png)

## Why I built this

Preparing a rehearsal involves two different questions. Is the room free when we need it? Can we get enough stands, chairs and instruments from across campus?

I wanted teachers to answer both from a single floor plan. A teacher can start with the room they know, see what is available and assemble a kit across several rooms. After rehearsal, they can return the stands while keeping the risers for the next performance.

## Try a rehearsal in 90 seconds

1. Open **A01** on Monday at 13:00. Book a quartet rehearsal, then open **Week** to see the reserved hour.
2. Add two music stands from **A01** and a choir riser from **A02**. Open **Kit** and check them out for a spring concert.
3. In **Loans**, return the two stands. The riser stays on the same loan. Check the room counts, then return the remaining item.
4. Switch to **中文** or use **Reset** to restore the initial week.

## Design and engineering

- **Spatial navigation.** A custom SVG floor plan projects nine fictional rooms onto an angled plane. Screen-aligned room labels stay readable. Keyboard users can tab between rooms and use Enter or Space.
- **Scheduling.** The map and five-day timetable share one booking model. Each room has eight one-hour periods per day. Booking an occupied period is blocked.
- **Inventory.** Available quantity equals total stock minus repairs and outstanding loans. A kit is checked in full before checkout. Returns update individual loan lines and cannot exceed the outstanding balance.
- **Privacy.** This standalone portfolio version uses original illustrations and fictional data. It has no school accounts, backend connection, remote analytics or production records. Browser storage keeps changes on the current device. Use sample text only.

The demo uses HTML, CSS and native JavaScript modules. It models one teacher working through a sample week. Multi-user synchronization and institutional authentication are outside this public demo.

## Run locally

With Python 3 installed, start a static server in the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). No build or package installation is required.

Run the model tests with Node.js 20 or newer.

```sh
node --test tests/*.mjs
```

## 中文简介

这是一个为音乐教师设计的交互演示。可以从空间地图查看空闲教室、安排排练、跨房间借用器材，并按实际数量分次归还。右上角可切换中文。所有房间、人员和排期均为虚构，数据只保存在当前浏览器，点击「重置」即可重新体验。
