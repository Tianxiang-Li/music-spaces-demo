# Music Spaces · From a floor plan to a rehearsal

[Interactive demo](https://tianxiang-li.github.io/music-spaces-demo/) · [中文复盘](#中文复盘) · [Project home](../README.md)

**My role** — I defined the workflows, designed the interface and implemented the product. The original work supports a music department. This public version uses a fictional campus so visitors can try the decisions teachers make without access to institutional systems.

## One rehearsal, two constraints

A teacher needs a room for two hours and equipment from several rooms. A free room on the map might have a class starting halfway through. A stand can be physically present yet unavailable because it needs repair. I separated those decisions into room bookings and equipment loans. The floor plan connects them by location.

### 1. Keep the room for the whole rehearsal

The [sample schedule](https://tianxiang-li.github.io/music-spaces-demo/#schedule) opens on Monday at 13:00. Select **Rehearsal** and compare these two hours.

| Time | A01 · Orchestra Hall | A02 · Choir Studio | A03 · Band Room |
| --- | --- | --- | --- |
| 13:00–14:00 | Free | Chamber choir | Free |
| 14:00–15:00 | Free | Free | Jazz trio |

Both rows show two free rooms. Their intersection contains just A01. **Find rooms** checks each room for the full interval and rejects a request that crosses the lunch break. The two periods share a booking identifier so cancellation releases both.

![Light to dark red-brown occupancy scale with a floor plan and room list](week.png)

The week view answers *when*. The day view answers *where*. The room view answers *what else happens here*. Searching for an organizer adds gold markers while preserving the underlying occupancy colors. A colleague's booking still counts even when it falls outside a search.

### 2. Keep one kit together through a partial return

A teacher checks out two stands from A01 and a riser from A02. The loan has one destination and separate balances per item. The demo validates every line before changing stock. If one line exceeds availability, the entire kit stays editable. Returning the stands leaves the riser outstanding.

| Moment in a fresh demo | A01 stands available | A02 risers available |
| --- | ---: | ---: |
| Before checkout | 42 | 3 |
| After checkout | 40 | 2 |
| After returning the stands | 42 | 2 |
| After returning the riser | 42 | 3 |

### 3. Make the same decisions on a phone

The day view keeps time labels visible while rooms scroll horizontally. A selected time opens a short list of activities and organizers. People can tap a room by name even when the drawing is too small to target.

<img src="day-mobile.png" width="310" alt="Mobile day comparison after booking a two-hour quartet rehearsal">

## What runs where

| Area | Public browser demo | Institutional application |
| --- | --- | --- |
| Rooms | Illustrated map, three views, availability, activity search | Term calendars, recurring schedules, exceptions, conflict coordination and spreadsheet exchange |
| Equipment | Stock search, cross-room kit, partial and full returns | Reservations, collection, renewals, condition reports and overdue reminders |
| Asset lifecycle | Repair quantities affect availability | Purchase reconciliation, partial deliveries, asset numbering, inspections, repairs, transfers and staff handovers |
| Access | One fictional session on this device | Staff sign-in, module permissions, restricted purchasing, confirmations and an activity history |
| Operations | Resettable local storage | PostgreSQL, in-app notifications, monthly export reminders and administrator-confirmed archiving |

**Current design work** — A horizontally scrollable loan timeline places requests in checkout order. Completed loans end at the actual return time. Overdue balances need a visible label and a direct path to the details. The public demo currently uses loan cards.

## Engineering notes

The standalone demo has no remote data service. [The model](../model.mjs) handles availability and loan balances, [the map](../map.mjs) projects the same nine rooms into two SVG views, and [the interface](../app.mjs) renders both languages. [Model tests](../tests/model.test.mjs) exercise double booking, continuous time, organizer search, failed checkout and partial returns.

The institutional system handles cases a single browser cannot reproduce. Concurrent updates are checked against shared inventory. A duplicate submission can be recognized by its receipt. Permission checks limit the data returned to each role. A teacher with room-only access can check availability without receiving the inventory or another teacher's private booking details.

## 中文复盘

我负责需求梳理、交互设计和开发。音乐老师筹备排练时，常常先想到某间教室，再想到要从其他地方借什么。地图把两件事连起来，但登记借用器材不会自动占用取件教室。

**找连续空房。** 示例中，周一 13:00 和 14:00 都有两间排练室空闲。第一节有合唱，第二节有爵士三重奏。真正能从 13:00 连用到 15:00 的只有 A01。全局周课表用颜色展示预约密度，金色标记筛选结果。单日对照显示同一时段各房间的活动，单间周表用于登记和取消。

**按实际数量归还。** 两个谱架和一个合唱台可以合成一张借用单。先归还谱架，谱架库存随即恢复，合唱台仍保留一件待还。任何一项超出库存，整单留在清单中供老师调整。

**校内版进展。** 教师端支持周期排期、调课、冲突协调、器材预约与续借、到货确认、盘点编号、报修、调拨和人员交接。管理端按模块分配权限，用站内通知跟进确认事项，每月提醒管理员导出总表并确认归档。下一步正在改进借用时间轴，让老师左右滑动查日期，识别逾期记录，并按实际归还时间回看历史。

**公开范围。** 本仓库单独实现了核心操作，使用虚构教室、人物和课表。数据保存在浏览器内，公开演示没有接入校内账号、数据库和审批系统。
