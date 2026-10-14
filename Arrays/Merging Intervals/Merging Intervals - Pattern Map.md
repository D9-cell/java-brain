---
topic: Merging Intervals
type: pattern-map
tags: [java-brain, pattern-map]
---
# Merging Intervals: Pattern Map

> [!TIP]
> **🧠 One picture to keep**
> **Sort by start**, then keep one running block: if the next start is inside the block, **stretch its end**; otherwise **close it and open a new one**.
> 1. **Merge**: Merge Intervals, Insert Interval, Count Days Without Meetings, Grid Cut into Sections.
> 2. **Two sorted lists**: intersect the current pair, **advance whichever ends first** (Interval List Intersections, Meeting Scheduler).
> 3. **Covering**: sort start ascending, end descending; count ends that beat the max (Remove Covered Intervals).
> 4. **Runs as intervals**: Summary Ranges, Data Stream as Disjoint Intervals, Special Array II.
> 5. **Bands of values**: Minimum Operations to Make Array Elements Zero splits ranges by powers of 4.

**All animations:** [▶ Merging Intervals Animations](https://d9-cell.github.io/java-brain/Arrays/Merging%20Intervals/Merging%20Intervals%20Animations.html) · ⬆ [00 Brain Map](../../00%20Brain%20Map.md)

## Java toolkit
| Need | Java |
|---|---|
| Sort by start | `Arrays.sort(a, (x, y) -> Integer.compare(x[0], y[0]))` |
| Start up, end down | `x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(y[1], x[1])` |
| Growing output | `List<int[]>` then `toArray(new int[0][])` |
| Last merged | `merged.get(merged.size() - 1)` |
| Ordered starts | `TreeMap<Integer, Integer>` with `floorEntry` |
| Overlap of [a, b] and [c, d] | `max(a, c) <= min(b, d)` |

## Patterns in this folder
```mermaid
graph LR
  M((Sort by start)) --> G[Merge running block<br/>Merge Intervals, Insert Interval, Count Days, Grid Cut]
  M --> T[Two lists, advance earlier end<br/>Interval List Intersections, Meeting Scheduler]
  M --> C[Covering<br/>Remove Covered Intervals]
  R((Runs as intervals)) --> S[Summary Ranges, Data Stream, Special Array II]
  B((Value bands)) --> Z[Array Elements Zero]
```

| # | Problem | Pattern | Mantra | Level |
|---|---|---|---|---|
| 1 | [Merge Intervals](Merge%20Intervals.md) | Merge running block | sort · overlap → end = max · else new block | Medium |
| 2 | [Insert Interval](Insert%20Interval.md) | Merge running block | end < start → copy · start ≤ end → absorb · then copy | Medium |
| 3 | [Interval List Intersections](Interval%20List%20Intersections.md) | Two lists, advance earlier end | lo = max starts · hi = min ends · advance the earlier end | Medium |
| 4 | [Remove Covered Intervals](Remove%20Covered%20Intervals.md) | Covering | sort (start ↑, end ↓) · end > maxEnd → keep | Medium |
| 5 | [Count Days Without Meetings](Count%20Days%20Without%20Meetings.md) | Merge running block | gap = start − end − 1 · end = max · + days − end | Medium |
| 6 | [Check if Grid can be Cut into Sections](Check%20if%20Grid%20can%20be%20Cut%20into%20Sections.md) | Merge running block, Projections | project · merge (touching is fine) · groups ≥ 3 | Medium |
| 7 | [Summary Ranges](Summary%20Ranges.md) | Runs as intervals | start = nums[i] · while next == cur + 1 · write | Easy |
| 8 | [Data Stream as Disjoint Intervals](Data%20Stream%20as%20Disjoint%20Intervals.md) | Runs as intervals, TreeMap | floorEntry · join left (end == v − 1) · join right (start == v + 1) | Hard |
| 9 | [Meeting Scheduler](Meeting%20Scheduler.md) | Two lists, advance earlier end | overlap ≥ duration → [lo, lo + d] · else advance the earlier end | Medium |
| 10 | [Special Array II](Special%20Array%20II.md) | Runs as intervals, Prefix sums | bad[i] = bad[i − 1] + same parity · bad[r] == bad[l] | Medium |
| 11 | [Minimum Operations to Make Array Elements Zero](Minimum%20Operations%20to%20Make%20Array%20Elements%20Zero.md) | Value bands, Counting | bands 1–3, 4–15, 16–63 … · steps × count · (sum + 1) / 2 | Hard |

## Suggested learning order
1. [Merge Intervals](Merge%20Intervals.md) ⭐, [Summary Ranges](Summary%20Ranges.md), [Insert Interval](Insert%20Interval.md) ⭐
2. [Interval List Intersections](Interval%20List%20Intersections.md) ⭐, [Meeting Scheduler](Meeting%20Scheduler.md), [Remove Covered Intervals](Remove%20Covered%20Intervals.md), [Count Days Without Meetings](Count%20Days%20Without%20Meetings.md)
3. [Special Array II](Special%20Array%20II.md), [Check if Grid can be Cut into Sections](Check%20if%20Grid%20can%20be%20Cut%20into%20Sections.md), [Data Stream as Disjoint Intervals](Data%20Stream%20as%20Disjoint%20Intervals.md)
4. [Minimum Operations to Make Array Elements Zero](Minimum%20Operations%20to%20Make%20Array%20Elements%20Zero.md)

## Connections to other folders
- [Rooms Events and Calendars - Pattern Map](../Rooms%20Events%20and%20Calendars/Rooms%20Events%20and%20Calendars%20-%20Pattern%20Map.md) for scheduling with heaps
- [Intervals and Scheduling - Pattern Map](../../Greedy/Intervals%20and%20Scheduling/Intervals%20and%20Scheduling%20-%20Pattern%20Map.md) for greedy interval picks (Non-overlapping Intervals, Arrows)
- [Line Sweep - Pattern Map](../../Line%20Sweep/Line%20Sweep%20-%20Pattern%20Map.md) for counting overlaps with +1/−1 events
- [Partition Labels](../Two%20Pointers%20In%20Place%20and%20Scans/Partition%20Labels.md) for merging letter ranges
