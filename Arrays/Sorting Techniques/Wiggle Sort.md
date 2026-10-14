---
topic: Sorting Techniques
pattern: [Local swaps]
source: LeetCode 280
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Wiggle Sort

> [!TIP]
> **🧠 Memory hook**
> Odd index must **rise**, even index must **fall**. If a pair is wrong, **swap it**; the swap never breaks the pair before.
> **Mantra: odd i: nums[i] < nums[i − 1] → swap · even i: nums[i] > nums[i − 1] → swap**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html#p=1) · **Pattern hub:** [Sorting Techniques - Pattern Map](Sorting%20Techniques%20-%20Pattern%20Map.md)

## Problem
Reorder nums in place so nums[0] ≤ nums[1] ≥ nums[2] ≤ nums[3] …

## Key insight
If i should rise but falls, nums[i − 1] is larger than nums[i]; swapping puts a larger value at i − 1, which keeps its earlier relation true.

## Approach: One pass of swaps
```java
// Swaps neighbours that break nums[0] <= nums[1] >= nums[2] <= ...
void wiggleSort(int[] nums) {
    for (int i = 1; i < nums.length; i++) {
        boolean shouldRise = i % 2 == 1;
        if (shouldRise ? nums[i] < nums[i - 1] : nums[i] > nums[i - 1]) {
            int t = nums[i];
            nums[i] = nums[i - 1];
            nums[i - 1] = t;
        }
    }
}
```

| Approach | Time | Space |
|---|---|---|
| One pass of swaps | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why is the earlier pair safe?</summary>

The swap only makes nums[i − 1] more extreme in the right direction.

</details>


<details><summary>Sort-based version?</summary>

Sort, then swap pairs (1,2), (3,4) …

</details>


## Connected
- [Sort Colors](../Two%20Pointers%20In%20Place%20and%20Scans/Sort%20Colors.md)
