---
topic: Rooms Events and Calendars
pattern: [Neighbour checks]
source: LeetCode 252
difficulty: Easy
companies: [Amazon, Meta]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Meeting Rooms

> [!TIP]
> **🧠 Memory hook**
> Sort by start. One person can attend all only if **every meeting starts after the previous one ends**.
> **Mantra: sort · start < previous end → false**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Rooms%20Events%20and%20Calendars/Rooms%20Events%20and%20Calendars%20Animations.html#p=0) · **Pattern hub:** [Rooms Events and Calendars - Pattern Map](Rooms%20Events%20and%20Calendars%20-%20Pattern%20Map.md)

## Problem
Given meeting intervals [start, end), decide whether one person can attend them all.

## Key insight
After sorting, if any two meetings overlap, some pair of neighbours overlaps.

## Approach: Sort + neighbour check
```java
// Sorts by start and checks that no meeting starts before the previous one ends
boolean canAttendMeetings(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    for (int i = 1; i < intervals.length; i++)
        if (intervals[i][0] < intervals[i - 1][1]) return false;
    return true;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + neighbour check | O(n log n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why are neighbours enough?</summary>

The earliest-starting overlapper is right after it.

</details>


<details><summary>Touching [1,5] and [5,8]?</summary>

Allowed (strict <).

</details>


## Connected
- [Meeting Rooms II](../../Line%20Sweep/Meeting%20Rooms%20II.md)
- [Meeting Rooms III](Meeting%20Rooms%20III.md)
