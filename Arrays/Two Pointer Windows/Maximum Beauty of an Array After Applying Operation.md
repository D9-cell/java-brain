---
topic: Two Pointer Windows
pattern: [Sort then value window, Intervals]
source: LeetCode 2779
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Maximum Beauty of an Array After Applying Operation

> [!TIP]
> **🧠 Memory hook**
> Each x can become anything in **[x − k, x + k]**. Values can meet when **max − min ≤ 2k**, so find the widest such sorted window.
> **Mantra: sort · shrink while nums[j] − nums[i] > 2k · best = j − i + 1**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointer%20Windows/Two%20Pointer%20Windows%20Animations.html#p=7) · **Pattern hub:** [Two Pointer Windows - Pattern Map](Two%20Pointer%20Windows%20-%20Pattern%20Map.md)

## Problem
Each index may be changed once to any value in [nums[i] − k, nums[i] + k]. Return the longest subsequence of equal values possible.

## Key insight
Equal values need overlapping intervals; equal-length intervals overlap exactly when their centres are at most 2k apart.

## Approach: Sort + sliding window
```java
// Returns the largest sorted window whose spread is at most 2k
int maximumBeauty(int[] nums, int k) {
    Arrays.sort(nums);
    int i = 0, best = 0;
    for (int j = 0; j < nums.length; j++) {
        while (nums[j] - nums[i] > 2 * k) i++;
        best = Math.max(best, j - i + 1);
    }
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + sliding window | O(n log n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why 2k?</summary>

Two intervals of radius k overlap when their centres are ≤ 2k apart.

</details>


<details><summary>Interval view?</summary>

Maximum number of overlapping intervals.

</details>


## Connected
- [Minimum Removals to Balance Array](Minimum%20Removals%20to%20Balance%20Array.md)
- [Frequency of the Most Frequent Element](../../Sliding%20Window/Frequency%20of%20the%20Most%20Frequent%20Element.md)
