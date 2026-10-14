---
topic: Merging Intervals
pattern: [Two lists, advance earlier end]
source: LeetCode 986
difficulty: Medium
companies: [Meta]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Interval List Intersections

> [!TIP]
> **🧠 Memory hook**
> Overlap is **[max of starts, min of ends]**. Then drop **whichever interval ends first**; it cannot meet anything else.
> **Mantra: lo = max starts · hi = min ends · advance the earlier end**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Merging%20Intervals/Merging%20Intervals%20Animations.html#p=2) · **Pattern hub:** [Merging Intervals - Pattern Map](Merging%20Intervals%20-%20Pattern%20Map.md)

## Problem
Two lists of disjoint sorted intervals are given. Return their intersection.

## Key insight
The interval that ends first is finished: every later interval in the other list starts after the current one.

## Approach: Two pointers
```java
// Intersects the current pair and advances whichever interval ends first
int[][] intervalIntersection(int[][] first, int[][] second) {
    List<int[]> result = new ArrayList<>();
    int i = 0, j = 0;
    while (i < first.length && j < second.length) {
        int lo = Math.max(first[i][0], second[j][0]);
        int hi = Math.min(first[i][1], second[j][1]);
        if (lo <= hi) result.add(new int[]{lo, hi});
        if (first[i][1] < second[j][1]) i++;
        else j++;
    }
    return result.toArray(new int[0][]);
}
```

| Approach | Time | Space |
|---|---|---|
| Two pointers | O(n + m) | O(1) extra |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why advance the earlier end?</summary>

It cannot overlap the next interval of the other list.

</details>


<details><summary>Empty overlap test?</summary>

lo > hi.

</details>


## Connected
- [Meeting Scheduler](Meeting%20Scheduler.md)
