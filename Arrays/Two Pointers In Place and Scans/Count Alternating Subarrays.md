---
topic: Two Pointers In Place and Scans
pattern: [Runs and segments]
source: LeetCode 3101
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Count Alternating Subarrays

> [!TIP]
> **🧠 Memory hook**
> Keep the length of the **alternating run ending here**; it is also the number of alternating subarrays ending here.
> **Mantra: differs from previous → run + 1 · else 1 · count += run**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=16) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
nums is binary. Count subarrays where no two adjacent elements are equal.

## Key insight
A run of length L contributes L(L + 1)/2, the same as adding 1, 2, …, L step by step.

## Approach: Run length
```java
// Adds the length of the alternating run ending at each index
long countAlternatingSubarrays(int[] nums) {
    long count = 0;
    int run = 0;
    for (int i = 0; i < nums.length; i++) {
        run = (i > 0 && nums[i] != nums[i - 1]) ? run + 1 : 1;
        count += run;
    }
    return count;
}
```

| Approach | Time | Space |
|---|---|---|
| Run length | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why long?</summary>

Up to n(n + 1)/2 ≈ 5·10⁹.

</details>


<details><summary>Run-block version?</summary>

Jump over each run and add L(L + 1)/2.

</details>


## Connected
- [Alternating Groups II](../../Sliding%20Window/Alternating%20Groups%20II.md)
