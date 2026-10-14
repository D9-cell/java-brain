---
topic: Two Pointer Windows
pattern: [Sort then value window]
source: LeetCode 1984
difficulty: Easy
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Minimum Difference Between Highest and Lowest of K Scores

> [!TIP]
> **🧠 Memory hook**
> After sorting, the best k scores are **k neighbours**. Slide a window of k: spread = last − first.
> **Mantra: sort · min over i of nums[i + k − 1] − nums[i]**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointer%20Windows/Two%20Pointer%20Windows%20Animations.html#p=3) · **Pattern hub:** [Two Pointer Windows - Pattern Map](Two%20Pointer%20Windows%20-%20Pattern%20Map.md)

## Problem
Pick k scores so that highest − lowest is as small as possible. Return that difference.

## Key insight
Any chosen set can be replaced by the consecutive run between its min and max without making the spread larger.

## Approach: Sort + fixed window
```java
// Slides a window of k sorted scores and keeps the smallest spread
int minimumDifference(int[] nums, int k) {
    Arrays.sort(nums);
    int best = Integer.MAX_VALUE;
    for (int i = 0; i + k - 1 < nums.length; i++) best = Math.min(best, nums[i + k - 1] - nums[i]);
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + fixed window | O(n log n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why consecutive?</summary>

Gaps in a choice can be filled without changing min or max.

</details>


<details><summary>k = 1?</summary>

Answer 0.

</details>


## Connected
- [Maximum Beauty of an Array After Applying Operation](Maximum%20Beauty%20of%20an%20Array%20After%20Applying%20Operation.md)
