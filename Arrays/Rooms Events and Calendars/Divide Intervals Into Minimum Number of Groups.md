---
topic: Rooms Events and Calendars
pattern: [Heap of end times, Line sweep]
source: LeetCode 2406
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Divide Intervals Into Minimum Number of Groups

> [!TIP]
> **🧠 Memory hook**
> Groups needed = **deepest overlap**. Heap version: reuse the group that **ends earliest** if it ends before the new start.
> **Mantra: heap top < start → reuse · push end · answer = heap size**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Rooms%20Events%20and%20Calendars/Rooms%20Events%20and%20Calendars%20Animations.html#p=4) · **Pattern hub:** [Rooms Events and Calendars - Pattern Map](Rooms%20Events%20and%20Calendars%20-%20Pattern%20Map.md)

## Problem
Intervals are inclusive [left, right]. Divide them into the fewest groups with no two intersecting intervals in a group.

## Key insight
Inclusive ends: [1, 5] and [5, 8] intersect, so a group is reusable only when its end < the new start.

## Approach 1: Min-heap of ends
```java
// Reuses the group that ends earliest when it ends before the next start
int minGroups(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    PriorityQueue<Integer> ends = new PriorityQueue<>();
    for (int[] in : intervals) {
        if (!ends.isEmpty() && ends.peek() < in[0]) ends.poll();
        ends.add(in[1]);
    }
    return ends.size();
}
```

## Approach 2: Line sweep
+1 at left, −1 at right + 1; the maximum running sum is the answer.

```java
// Counts the deepest overlap with +1 at start and -1 after end
int minGroupsSweep(int[][] intervals) {
    int max = 0;
    for (int[] in : intervals) max = Math.max(max, in[1]);
    int[] diff = new int[max + 2];
    for (int[] in : intervals) {
        diff[in[0]]++;
        diff[in[1] + 1]--;
    }
    int cur = 0, best = 0;
    for (int d : diff) best = Math.max(best, cur += d);
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Min-heap of ends | O(n log n) | O(n) |
| Line sweep | O(n + maxEnd) | O(maxEnd) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why right + 1 in the sweep?</summary>

The interval still covers the right point.

</details>


<details><summary>Same as?</summary>

[Meeting Rooms II](../../Line%20Sweep/Meeting%20Rooms%20II.md) with inclusive ends.

</details>


## Connected
- [Meeting Rooms II](../../Line%20Sweep/Meeting%20Rooms%20II.md)
- [Car Pooling](../../Line%20Sweep/Car%20Pooling.md)
