---
topic: Two Pointer Windows
pattern: [Sort then value window]
source: LeetCode 3634
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Minimum Removals to Balance Array

> [!TIP]
> **🧠 Memory hook**
> Keep the largest sorted window with **max ≤ k × min**, remove the rest.
> **Mantra: sort · shrink while k · nums[i] < nums[j] · removals = n − keep**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointer%20Windows/Two%20Pointer%20Windows%20Animations.html#p=8) · **Pattern hub:** [Two Pointer Windows - Pattern Map](Two%20Pointer%20Windows%20-%20Pattern%20Map.md)

## Problem
An array is balanced when its max is at most k times its min. Return the minimum number of removals to make nums balanced.

## Key insight
Any kept set can be widened to the whole sorted range between its min and max without breaking the ratio.

## Approach: Sort + sliding window
```java
// Keeps the largest sorted window with max at most k times min
int minRemoval(int[] nums, int k) {
    Arrays.sort(nums);
    int i = 0, keep = 0;
    for (int j = 0; j < nums.length; j++) {
        while ((long) k * nums[i] < nums[j]) i++;
        keep = Math.max(keep, j - i + 1);
    }
    return nums.length - keep;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + sliding window | O(n log n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why long?</summary>

k · nums[i] can reach 10¹⁴.

</details>


<details><summary>Same idea?</summary>

Maximum Beauty with a ratio instead of a difference.

</details>


## Connected
- [Maximum Beauty of an Array After Applying Operation](Maximum%20Beauty%20of%20an%20Array%20After%20Applying%20Operation.md)
