---
topic: Merging Intervals
pattern: [Merge running block]
source: LeetCode 57
difficulty: Medium
companies: [Google, LinkedIn]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Insert Interval

> [!TIP]
> **🧠 Memory hook**
> Three phases: **copy what ends before**, **swallow what overlaps** into the new interval, **copy the rest**.
> **Mantra: end < start → copy · start ≤ end → absorb · then copy**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Merging%20Intervals/Merging%20Intervals%20Animations.html#p=1) · **Pattern hub:** [Merging Intervals - Pattern Map](Merging%20Intervals%20-%20Pattern%20Map.md)

## Problem
intervals is sorted and non-overlapping. Insert newInterval and merge where needed.

## Key insight
The list is already sorted, so there is no sort: one pass, O(n).

## Approach: Three-phase pass
```java
// Copies intervals before, merges the overlapping ones, then copies the rest
int[][] insert(int[][] intervals, int[] newInterval) {
    List<int[]> result = new ArrayList<>();
    int i = 0, n = intervals.length;
    int start = newInterval[0], end = newInterval[1];
    while (i < n && intervals[i][1] < start) result.add(intervals[i++]);
    while (i < n && intervals[i][0] <= end) {
        start = Math.min(start, intervals[i][0]);
        end = Math.max(end, intervals[i][1]);
        i++;
    }
    result.add(new int[]{start, end});
    while (i < n) result.add(intervals[i++]);
    return result.toArray(new int[0][]);
}
```

| Approach | Time | Space |
|---|---|---|
| Three-phase pass | O(n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Condition for "before"?</summary>

intervals[i][1] < newStart.

</details>


<details><summary>Condition for "overlap"?</summary>

intervals[i][0] ≤ newEnd.

</details>


## Connected
- [Merge Intervals](Merge%20Intervals.md)
