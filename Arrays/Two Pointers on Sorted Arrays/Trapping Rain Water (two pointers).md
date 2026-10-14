---
topic: Two Pointers on Sorted Arrays
pattern: [Move the weaker side, Running maximum]
source: LeetCode 42
difficulty: Hard
companies: [Amazon, Google, Goldman Sachs]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Trapping Rain Water (two pointers)

> [!TIP]
> **🧠 Memory hook**
> Water above a bar = **min(highest left, highest right) − bar**. With two pointers, the side with the **lower max** is already decided.
> **Mantra: leftMax < rightMax → settle left · else settle right**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=8) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
Given bar heights, return how much rain water is trapped.

## Key insight
If leftMax < rightMax, the right side surely has a wall at least rightMax, so the left bar's water is leftMax − height[i] no matter what lies between.

## Approach 1: Prefix and suffix maxima
```java
// Returns trapped water using prefix and suffix maximum arrays
int trapPrefix(int[] height) {
    int n = height.length, water = 0;
    int[] left = new int[n], right = new int[n];
    for (int i = 0; i < n; i++) left[i] = Math.max(i > 0 ? left[i - 1] : 0, height[i]);
    for (int i = n - 1; i >= 0; i--) right[i] = Math.max(i < n - 1 ? right[i + 1] : 0, height[i]);
    for (int i = 0; i < n; i++) water += Math.min(left[i], right[i]) - height[i];
    return water;
}
```

## Approach 2: Two pointers
```java
// Returns trapped water with two pointers and running maxima
int trap(int[] height) {
    int i = 0, j = height.length - 1, leftMax = 0, rightMax = 0, water = 0;
    while (i < j) {
        leftMax = Math.max(leftMax, height[i]);
        rightMax = Math.max(rightMax, height[j]);
        if (leftMax < rightMax) water += leftMax - height[i++];
        else water += rightMax - height[j--];
    }
    return water;
}
```

| Approach | Time | Space |
|---|---|---|
| Prefix and suffix maxima | O(n) | O(n) |
| Two pointers | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why may the left side be settled?</summary>

Its limit, leftMax, is the smaller of the two.

</details>


<details><summary>Stack version?</summary>

Fills water layer by layer between bars: [Trapping Rain Water (using stack)](../../Stack/Trapping%20Rain%20Water%20%28using%20stack%29.md).

</details>


## Connected
- [Trapping Rain Water (using stack)](../../Stack/Trapping%20Rain%20Water%20%28using%20stack%29.md)
- [Trapping Rain Water II](../../Heap/Trapping%20Rain%20Water%20II.md)
- [Container With Most Water](Container%20With%20Most%20Water.md)
