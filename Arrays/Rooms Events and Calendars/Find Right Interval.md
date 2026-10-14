---
topic: Rooms Events and Calendars
pattern: [Neighbour checks, TreeMap]
source: LeetCode 436
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Find Right Interval

> [!TIP]
> **🧠 Memory hook**
> Map **start → index** in a TreeMap. The right interval of [s, e] is **ceilingEntry(e)**.
> **Mantra: starts in TreeMap · ceilingEntry(end) · else −1**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Rooms%20Events%20and%20Calendars/Rooms%20Events%20and%20Calendars%20Animations.html#p=2) · **Pattern hub:** [Rooms Events and Calendars - Pattern Map](Rooms%20Events%20and%20Calendars%20-%20Pattern%20Map.md)

## Problem
Starts are unique. For each interval i, return the index of the interval with the smallest start ≥ end_i, or -1.

## Key insight
A sorted array of starts with a lower-bound binary search works the same.

## Approach: TreeMap ceiling
```java
// Looks up the smallest start at or after each end in a TreeMap
int[] findRightInterval(int[][] intervals) {
    TreeMap<Integer, Integer> startIndex = new TreeMap<>();
    for (int i = 0; i < intervals.length; i++) startIndex.put(intervals[i][0], i);
    int[] result = new int[intervals.length];
    for (int i = 0; i < intervals.length; i++) {
        Map.Entry<Integer, Integer> e = startIndex.ceilingEntry(intervals[i][1]);
        result[i] = e == null ? -1 : e.getValue();
    }
    return result;
}
```

| Approach | Time | Space |
|---|---|---|
| TreeMap ceiling | O(n log n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Can an interval be its own right interval?</summary>

Yes, when start == end.

</details>


<details><summary>Array version?</summary>

Sort [start, index] pairs and binary search.

</details>


## Connected
- [Successful Pairs of Spells and Potions](../Rotated%20Arrays%20and%20Sorted%20Queries/Successful%20Pairs%20of%20Spells%20and%20Potions.md)
