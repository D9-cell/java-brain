---
topic: Rooms Events and Calendars
pattern: [Neighbour checks, TreeMap]
source: LeetCode 729
difficulty: Medium
companies: [Google]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# My Calendar I

> [!TIP]
> **🧠 Memory hook**
> Bookings never overlap, so a new one can only clash with **the booking just before it or just after it**.
> **Mantra: floorEntry end > start → no · ceilingEntry start < end → no · else book**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Rooms%20Events%20and%20Calendars/Rooms%20Events%20and%20Calendars%20Animations.html#p=1) · **Pattern hub:** [Rooms Events and Calendars - Pattern Map](Rooms%20Events%20and%20Calendars%20-%20Pattern%20Map.md)

## Problem
Implement book(start, end) for half-open intervals; accept it only if it does not overlap an existing booking.

## Key insight
Kept bookings are disjoint and sorted by start inside the TreeMap, so two lookups decide in O(log n).

## Approach: TreeMap neighbours
```java
// Stores bookings by start and checks only the two neighbours of a new booking
static class MyCalendar {
    private final TreeMap<Integer, Integer> booked = new TreeMap<>();

    // Books [start, end) if it does not overlap the bookings next to it
    boolean book(int start, int end) {
        Map.Entry<Integer, Integer> before = booked.floorEntry(start);
        Map.Entry<Integer, Integer> after = booked.ceilingEntry(start);
        if (before != null && before.getValue() > start) return false;
        if (after != null && after.getKey() < end) return false;
        booked.put(start, end);
        return true;
    }
}
```

| Approach | Time | Space |
|---|---|---|
| TreeMap neighbours | O(log n) per book | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Which two entries are checked?</summary>

floorEntry(start) and ceilingEntry(start).

</details>


<details><summary>Brute force?</summary>

Compare with every booking: O(n) each.

</details>


## Connected
- [My Calendar II](../../Line%20Sweep/My%20Calendar%20II.md)
- [My Calendar III](../../Line%20Sweep/My%20Calendar%20III.md)
- [Data Stream as Disjoint Intervals](../Merging%20Intervals/Data%20Stream%20as%20Disjoint%20Intervals.md)
