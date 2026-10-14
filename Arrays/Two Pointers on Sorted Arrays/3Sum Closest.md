---
topic: Two Pointers on Sorted Arrays
pattern: [Fix one + two pointers]
source: LeetCode 16
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# 3Sum Closest

> [!TIP]
> **🧠 Memory hook**
> Same walk as 3Sum, but **remember the sum nearest the target** at every step.
> **Mantra: fix k · track |sum − t| · move by sign**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=3) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
Return the sum of three integers in nums that is closest to target (exactly one answer).

## Key insight
The pointer rule is unchanged: below target the sum must grow, above it must shrink. Each visited sum is a candidate.

## Approach: Sort + two pointers
```java
// Returns the triplet sum closest to target
int threeSumClosest(int[] nums, int target) {
    Arrays.sort(nums);
    int best = nums[0] + nums[1] + nums[2];
    for (int k = 0; k < nums.length - 2; k++) {
        int i = k + 1, j = nums.length - 1;
        while (i < j) {
            int sum = nums[k] + nums[i] + nums[j];
            if (Math.abs(sum - target) < Math.abs(best - target)) best = sum;
            if (sum == target) return sum;
            if (sum < target) i++;
            else j--;
        }
    }
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + two pointers | O(n²) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Early exit?</summary>

When sum == target, nothing can be closer.

</details>


<details><summary>Starting best?</summary>

Any real triplet, e.g. the first three.

</details>


## Connected
- [3Sum](3Sum.md)
