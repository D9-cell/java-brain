---
topic: Two Pointers In Place and Scans
pattern: [Runs and segments]
source: LeetCode 845
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Longest Mountain in Array

> [!TIP]
> **🧠 Memory hook**
> From a base, **climb while increasing, then descend while decreasing**. A real mountain needs both. Jump to where it ended.
> **Mantra: base → up run → down run → length · base = end**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=11) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
Return the length of the longest subarray that strictly increases then strictly decreases (at least 3 long), or 0.

## Key insight
The end of one mountain can be the base of the next, so the next base is the old end, never earlier.

## Approach: Walk up then down
```java
// Walks each mountain base, climbing up then down, and keeps the longest
int longestMountain(int[] arr) {
    int n = arr.length, best = 0, base = 0;
    while (base < n) {
        int end = base;
        if (end + 1 < n && arr[end] < arr[end + 1]) {
            while (end + 1 < n && arr[end] < arr[end + 1]) end++;
            if (end + 1 < n && arr[end] > arr[end + 1]) {
                while (end + 1 < n && arr[end] > arr[end + 1]) end++;
                best = Math.max(best, end - base + 1);
            }
        }
        base = Math.max(end, base + 1);
    }
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Walk up then down | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why max(end, base + 1)?</summary>

Flat or descending starts must still move.

</details>


<details><summary>DP version?</summary>

up[i] and down[i] arrays.

</details>


## Connected
- [Minimum Number of Removals to Make Mountain Array](../../DP/LIS%20and%20Variants/Minimum%20Number%20of%20Removals%20to%20Make%20Mountain%20Array.md)
- [Peak Index in a Mountain Array](../Binary%20Search%20Basics/Peak%20Index%20in%20a%20Mountain%20Array.md)
