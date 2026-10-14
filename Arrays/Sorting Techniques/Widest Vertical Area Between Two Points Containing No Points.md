---
topic: Sorting Techniques
pattern: [Neighbours after sorting]
source: LeetCode 1637
difficulty: Easy
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Widest Vertical Area Between Two Points Containing No Points

> [!TIP]
> **🧠 Memory hook**
> Only x matters. Sort the xs; the widest empty strip is the **largest gap between neighbours**.
> **Mantra: sort x · max(x[i] − x[i − 1])**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html#p=9) · **Pattern hub:** [Sorting Techniques - Pattern Map](Sorting%20Techniques%20-%20Pattern%20Map.md)

## Problem
Given points, return the widest vertical area (strip between two x values) with no points strictly inside.

## Key insight
The y coordinates are irrelevant because the area is unbounded vertically.

## Approach: Sort x + gaps
```java
// Sorts x coordinates and returns the largest gap
int maxWidthOfVerticalArea(int[][] points) {
    int[] xs = new int[points.length];
    for (int i = 0; i < points.length; i++) xs[i] = points[i][0];
    Arrays.sort(xs);
    int best = 0;
    for (int i = 1; i < xs.length; i++) best = Math.max(best, xs[i] - xs[i - 1]);
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort x + gaps | O(n log n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why ignore y?</summary>

The strip spans all heights.

</details>


<details><summary>Linear version?</summary>

Bucket idea from [Maximum Gap](Maximum%20Gap.md).

</details>


## Connected
- [Maximum Gap](Maximum%20Gap.md)
