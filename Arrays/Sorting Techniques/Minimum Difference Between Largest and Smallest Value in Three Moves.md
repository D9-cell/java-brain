---
topic: Sorting Techniques
pattern: [Neighbours after sorting]
source: LeetCode 1509
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Minimum Difference Between Largest and Smallest Value in Three Moves

> [!TIP]
> **🧠 Memory hook**
> Three moves are best spent on the ends. Remove **k smallest and 3 − k largest** (k = 0..3) and take the best spread.
> **Mantra: n ≤ 4 → 0 · min over k of nums[n − 4 + k] − nums[k]**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html#p=5) · **Pattern hub:** [Sorting Techniques - Pattern Map](Sorting%20Techniques%20-%20Pattern%20Map.md)

## Problem
In one move you change any element to any value. After at most three moves, return the minimum possible max − min.

## Key insight
Changing an element to a value already inside the range removes it from the spread, and only the extremes matter.

## Approach: Sort + four windows
```java
// Tries the four ways to spend three moves on the smallest and largest values
int minDifference(int[] nums) {
    int n = nums.length;
    if (n <= 4) return 0;
    Arrays.sort(nums);
    int best = Integer.MAX_VALUE;
    for (int left = 0; left <= 3; left++) best = Math.min(best, nums[n - 4 + left] - nums[left]);
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + four windows | O(n log n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why four cases?</summary>

0, 1, 2 or 3 of the moves go to the small end.

</details>


<details><summary>Linear version?</summary>

Only the 4 smallest and 4 largest matter: partial selection.

</details>


## Connected
- [Minimum Difference Between Highest and Lowest of K Scores](../Two%20Pointer%20Windows/Minimum%20Difference%20Between%20Highest%20and%20Lowest%20of%20K%20Scores.md)
