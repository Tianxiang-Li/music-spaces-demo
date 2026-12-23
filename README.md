# Music Spaces · 音乐空间

**[Try the demo](https://tianxiang-li.github.io/music-spaces-demo/)** · [Explore the schedule](https://tianxiang-li.github.io/music-spaces-demo/#schedule) · [Read the case study / 项目复盘](docs/case-study.md)

I built Music Spaces to answer two questions before rehearsal. Which room can we keep for the entire session? Where can we get enough stands, chairs and instruments?

**[Tianxiang Li](https://github.com/Tianxiang-Li)** · Product design and development · English / 中文 · Desktop and mobile

![Nine fictional music rooms with an interactive equipment panel](docs/overview.png)

## Try a two-hour rehearsal

1. Open **[Bookings](https://tianxiang-li.github.io/music-spaces-demo/#schedule)**. Choose **Rehearsal → Find rooms → 120 min** and select Monday at 13:00.
2. A02 has choir during the first hour. A03 has jazz during the second. Only A01 can host the whole rehearsal. Select A01 and book a quartet.
3. Switch to **Day** to compare the rooms, then **Room** to see both periods. Selecting either period lets you cancel the entire booking.
4. In **[Floor map](https://tianxiang-li.github.io/music-spaces-demo/#map)**, add two music stands from A01 and a choir riser from A02. Check out the kit for a concert.
5. In **[Loans](https://tianxiang-li.github.io/music-spaces-demo/#loans)**, return the stands first. Check the new balances, then return the remaining riser.

Use **Reset** for a fresh sample week. Changes stay in this browser. Please use fictional names.

## Project progress

| Iteration | What you can try |
| --- | --- |
| 01 · Map and inventory | Inspect nine rooms, search equipment, assemble a kit across rooms and return it in stages. |
| 02 · Scheduling | Compare a week, a day or one room. Filter by room type or wing, find continuous availability, and look up an organizer or activity. |
| Further work | The [case study](docs/case-study.md) covers access control, purchasing, maintenance, stock checks and the next iteration of the equipment timeline. |

![Weekly occupancy with a selected time, activity list and matching floor plan](docs/week.png)

The public project is an independent implementation with a fictional floor plan and sample records. It runs entirely in the browser. The deployed institutional application has separate code, authentication, data storage and administrative workflows.

## Run locally

Serve the repository root with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [localhost:8000](http://127.0.0.1:8000/). The demo uses native JavaScript modules, HTML, CSS and SVG. It needs no build step or dependencies. Run the model tests with Node.js 20 or newer.

```sh
node --test tests/*.mjs
```

## 中文简介

我从音乐教师筹备排练的实际流程出发，把找教室、确认时段、跨房间借器材和分批归还放进同一套界面。点击右上角「中文」，打开「房间预约」，选择「排练空间 → 找空房 → 120 分钟」，试试周一 13:00 开始的排练能用哪一间房。

第二版增加了全局周课表、单日对照、单间周表，以及按楼座、类型、组织者和活动名称筛选。公开演示使用虚构校园和示例周。校内版的业务流程、设计取舍和开发进展见[中英文项目复盘](docs/case-study.md)。
