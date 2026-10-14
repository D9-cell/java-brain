---
topic: Merging Intervals
pattern: [Merge running block]
source: LeetCode 56
difficulty: Medium
companies: [Amazon, Google, Meta]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Merge Intervals

> [!TIP]
> **🧠 Memory hook**
> Sort by start. **Next start ≤ current end → stretch the end**; otherwise push a new block.
> **Mantra: sort · overlap → end = max · else new block**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Merging%20Intervals/Merging%20Intervals%20Animations.html#p=0) · **Pattern hub:** [Merging Intervals - Pattern Map](Merging%20Intervals%20-%20Pattern%20Map.md)

## Problem
Merge all overlapping intervals and return the non-overlapping intervals that cover the same points.

## Key insight
After sorting by start, an interval can only overlap the last merged block; earlier blocks end before it begins.

## Approach: Sort + merge
```java
// Sorts by start and extends the last merged interval while they overlap
int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> merged = new ArrayList<>();
    for (int[] cur : intervals) {
        if (!merged.isEmpty() && cur[0] <= merged.get(merged.size() - 1)[1])
            merged.get(merged.size() - 1)[1] = Math.max(merged.get(merged.size() - 1)[1], cur[1]);
        else merged.add(new int[]{cur[0], cur[1]});
    }
    return merged.toArray(new int[0][]);
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + merge | O(n log n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why max for the end?</summary>

A contained interval must not shrink the block.

</details>


<details><summary>Touching [1,4] and [4,5]?</summary>

They merge (≤).

</details>


## Connected
- [Insert Interval](Insert%20Interval.md)
- [Partition Labels](../Two%20Pointers%20In%20Place%20and%20Scans/Partition%20Labels.md)
- [Non-overlapping Intervals](../../Greedy/Intervals%20and%20Scheduling/Non-overlapping%20Intervals.md)
