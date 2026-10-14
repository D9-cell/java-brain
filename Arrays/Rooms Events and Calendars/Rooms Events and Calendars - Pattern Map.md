---
topic: Rooms Events and Calendars
type: pattern-map
tags: [java-brain, pattern-map]
---
# Rooms Events and Calendars: Pattern Map

> [!TIP]
> **🧠 One picture to keep**
> Process intervals **in start order** and keep the right structure for "who is free next".
> 1. **Neighbour checks**: sorted order means only neighbours can clash (Meeting Rooms, My Calendar I, Find Right Interval).
> 2. **Heap of end times**: the earliest-ending room or chair is the one to reuse (Divide Intervals Into Groups, Meeting Rooms III, Smallest Unoccupied Chair).
> 3. **Earliest deadline first**: each day take the open event ending soonest (Maximum Number of Events).
> 4. **Sort by end, greedy points**: Set Intersection Size At Least Two.
> 5. **Take or skip + binary search for the next event**: Events II, Two Best Non-Overlapping Events.
> 6. **Finish the first job early**: Land and Water Rides.

**All animations:** [▶ Rooms Events and Calendars Animations](https://d9-cell.github.io/java-brain/Arrays/Rooms%20Events%20and%20Calendars/Rooms%20Events%20and%20Calendars%20Animations.html) · ⬆ [00 Brain Map](../../00%20Brain%20Map.md)

## Java toolkit
| Need | Java |
|---|---|
| Min-heap of ends | `PriorityQueue<Integer> ends = new PriorityQueue<>()` |
| Heap of [time, id] | `new PriorityQueue<long[]>((a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]))` |
| Neighbours of a key | `TreeMap.floorEntry(k)`, `ceilingEntry(k)` |
| First start after t | binary search on starts, `events[mid][0] > t` |
| Half-open overlap | `max(starts) < min(ends)` |

## Patterns in this folder
```mermaid
graph LR
  S((Start order)) --> N[Neighbour checks<br/>Meeting Rooms, My Calendar I, Find Right Interval]
  S --> H[Heap of end times<br/>Divide Into Groups, Meeting Rooms III, Smallest Chair]
  S --> E[Earliest deadline<br/>Maximum Number of Events]
  S --> D[Take or skip + binary search<br/>Events II, Two Best Events]
  X((End order)) --> P[Greedy points<br/>Set Intersection Size At Least Two]
  F((Two kinds)) --> L[Land and Water Rides]
```

| # | Problem | Pattern | Mantra | Level |
|---|---|---|---|---|
| 1 | [Meeting Rooms](Meeting%20Rooms.md) | Neighbour checks | sort · start < previous end → false | Easy |
| 2 | [My Calendar I](My%20Calendar%20I.md) | Neighbour checks, TreeMap | floorEntry end > start → no · ceilingEntry start < end → no · else book | Medium |
| 3 | [Find Right Interval](Find%20Right%20Interval.md) | Neighbour checks, TreeMap | starts in TreeMap · ceilingEntry(end) · else −1 | Medium |
| 4 | [Set Intersection Size At Least Two](Set%20Intersection%20Size%20At%20Least%20Two.md) | Sort by end, Greedy points | start > p2 → add end − 1, end · start > p1 → add end | Hard |
| 5 | [Divide Intervals Into Minimum Number of Groups](Divide%20Intervals%20Into%20Minimum%20Number%20of%20Groups.md) | Heap of end times, Line sweep | heap top < start → reuse · push end · answer = heap size | Medium |
| 6 | [Meeting Rooms III](Meeting%20Rooms%20III.md) | Heap of end times, Two heaps | release ended → free heap · free → lowest room · else delay into earliest room | Hard |
| 7 | [The Number of the Smallest Unoccupied Chair](The%20Number%20of%20the%20Smallest%20Unoccupied%20Chair.md) | Heap of end times, Two heaps | leaving.peek ≤ arrival → free chair · seat = min free or next new chair | Medium |
| 8 | [Maximum Number of Events That Can Be Attended](Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended.md) | Earliest deadline first, Heap | add starts · drop ended · poll min end · attended++ | Medium |
| 9 | [Maximum Number of Events That Can Be Attended II](Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended%20II.md) | Take or skip, Binary search | dp[i][j] = max(dp[i + 1][j], value + dp[next[i]][j − 1]) | Hard |
| 10 | [Two Best Non-Overlapping Events](Two%20Best%20Non-Overlapping%20Events.md) | Binary search, Suffix maximum | bestFrom[i] = max value from i on · e + bestFrom[first start > end] | Medium |
| 11 | [Earliest Finish Time for Land and Water Rides](Earliest%20Finish%20Time%20for%20Land%20and%20Water%20Rides.md) | Two kinds, Greedy | first = min(start + duration) · best = min(max(first, start2) + dur2) · try both orders | Medium |

## Suggested learning order
1. [Meeting Rooms](Meeting%20Rooms.md) ⭐, [My Calendar I](My%20Calendar%20I.md), [Find Right Interval](Find%20Right%20Interval.md)
2. [Divide Intervals Into Minimum Number of Groups](Divide%20Intervals%20Into%20Minimum%20Number%20of%20Groups.md) ⭐, [The Number of the Smallest Unoccupied Chair](The%20Number%20of%20the%20Smallest%20Unoccupied%20Chair.md), [Earliest Finish Time for Land and Water Rides](Earliest%20Finish%20Time%20for%20Land%20and%20Water%20Rides.md)
3. [Maximum Number of Events That Can Be Attended](Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended.md) ⭐, [Two Best Non-Overlapping Events](Two%20Best%20Non-Overlapping%20Events.md), [Meeting Rooms III](Meeting%20Rooms%20III.md)
4. [Maximum Number of Events That Can Be Attended II](Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended%20II.md), [Set Intersection Size At Least Two](Set%20Intersection%20Size%20At%20Least%20Two.md)

## Connections to other folders
- [Meeting Rooms II](../../Line%20Sweep/Meeting%20Rooms%20II.md) for the room count with a line sweep
- [My Calendar II](../../Line%20Sweep/My%20Calendar%20II.md) and [My Calendar III](../../Line%20Sweep/My%20Calendar%20III.md) for double and k bookings
- [Merging Intervals - Pattern Map](../Merging%20Intervals/Merging%20Intervals%20-%20Pattern%20Map.md) for merging
- [Heap - Pattern Map](../../Heap/Heap%20-%20Pattern%20Map.md) for more heap scheduling (Single-Threaded CPU, IPO)
