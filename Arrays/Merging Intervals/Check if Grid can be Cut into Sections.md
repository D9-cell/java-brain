---
topic: Merging Intervals
pattern: [Merge running block, Projections]
source: LeetCode 3394
difficulty: Medium
companies: [Amazon, Google]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Check if Grid can be Cut into Sections

> [!TIP]
> **🧠 Memory hook**
> Project rectangles onto one axis and merge the spans. **Three or more separate groups** means two cuts fit. Try x and y.
> **Mantra: project · merge (touching is fine) · groups ≥ 3**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Merging%20Intervals/Merging%20Intervals%20Animations.html#p=5) · **Pattern hub:** [Merging Intervals - Pattern Map](Merging%20Intervals%20-%20Pattern%20Map.md)

## Problem
On an n × n grid with non-overlapping rectangles, decide if two parallel cuts (both horizontal or both vertical) split it into three sections that each hold at least one rectangle, with no rectangle cut.

## Key insight
A cut line is allowed exactly at a gap between merged spans. Spans that only touch (end == start) can be separated, so the new group starts when s[0] ≥ end.

## Approach: Merge projections
```java
// Tries horizontal and vertical cuts using the rectangles' projections
boolean checkValidCuts(int n, int[][] rectangles) {
    int m = rectangles.length;
    int[][] xs = new int[m][], ys = new int[m][];
    for (int k = 0; k < m; k++) {
        xs[k] = new int[]{rectangles[k][0], rectangles[k][2]};
        ys[k] = new int[]{rectangles[k][1], rectangles[k][3]};
    }
    return canCut(xs) || canCut(ys);
}

// Merges touching-free projections and checks for at least three groups
boolean canCut(int[][] spans) {
    Arrays.sort(spans, (a, b) -> Integer.compare(a[0], b[0]));
    int groups = 0, end = -1;
    for (int[] s : spans) {
        if (s[0] >= end) groups++;
        end = Math.max(end, s[1]);
    }
    return groups >= 3;
}
```

| Approach | Time | Space |
|---|---|---|
| Merge projections | O(m log m) | O(m) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why ≥ and not >?</summary>

A cut can sit on a shared border.

</details>


<details><summary>Why both axes?</summary>

The cuts may be horizontal or vertical.

</details>


## Connected
- [Merge Intervals](Merge%20Intervals.md)
