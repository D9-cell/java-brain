---
topic: Two Pointers on Sorted Arrays
pattern: [Count a block, Powers of two]
source: LeetCode 1498
difficulty: Medium
companies: [Amazon]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Number of Subsequences That Satisfy the Given Sum Condition

> [!TIP]
> **🧠 Memory hook**
> Only min and max matter, so sort. If nums[i] + nums[j] ≤ target, i is the min and **any subset of (i, j] can join → 2^(j−i)**.
> **Mantra: fits → count += 2^(j − i), i++ · else j--**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=9) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
Count non-empty subsequences whose min + max ≤ target, modulo 10⁹ + 7.

## Key insight
A subsequence is a set of elements, so sorting does not change the answer.

## Approach: Sort + two pointers
```java
// Counts subsequences whose min plus max is at most target
int numSubseq(int[] nums, int target) {
    Arrays.sort(nums);
    int n = nums.length;
    int[] pow = new int[n];
    pow[0] = 1;
    for (int k = 1; k < n; k++) pow[k] = pow[k - 1] * 2 % MOD;
    int i = 0, j = n - 1, count = 0;
    while (i <= j) {
        if (nums[i] + nums[j] <= target) {
            count = (count + pow[j - i]) % MOD;
            i++;
        } else j--;
    }
    return count;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + two pointers | O(n log n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why 2^(j − i)?</summary>

nums[i] is in; each of the j − i others is in or out.

</details>


<details><summary>Why precompute powers?</summary>

Avoid repeated modular exponentiation.

</details>


## Connected
- [Valid Triangle Number](Valid%20Triangle%20Number.md)
