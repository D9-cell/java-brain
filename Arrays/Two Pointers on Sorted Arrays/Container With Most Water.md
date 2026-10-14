---
topic: Two Pointers on Sorted Arrays
pattern: [Move the weaker side]
source: LeetCode 11
difficulty: Medium
companies: [Amazon, Google]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Container With Most Water

> [!TIP]
> **🧠 Memory hook**
> Width only shrinks, so **only a taller short wall can help**. Always move the shorter line.
> **Mantra: area = width × min · move the shorter**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=7) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
Pick two lines; the container holds (j − i) × min(height[i], height[j]). Return the maximum.

## Key insight
Keeping the shorter line and moving the taller one can never give more water: the height stays capped and the width drops.

## Approach: Opposite-end pointers
```java
// Returns the most water two lines can hold by moving the shorter line inward
int maxArea(int[] height) {
    int i = 0, j = height.length - 1, best = 0;
    while (i < j) {
        best = Math.max(best, (j - i) * Math.min(height[i], height[j]));
        if (height[i] < height[j]) i++;
        else j--;
    }
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Opposite-end pointers | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why move the shorter?</summary>

It is the bottleneck for every narrower container.

</details>


<details><summary>Equal heights?</summary>

Move either one.

</details>


## Connected
- [Trapping Rain Water (two pointers)](Trapping%20Rain%20Water%20%28two%20pointers%29.md)
