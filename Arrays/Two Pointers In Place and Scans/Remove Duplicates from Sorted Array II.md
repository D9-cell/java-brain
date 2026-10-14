---
topic: Two Pointers In Place and Scans
pattern: [Read and write]
source: LeetCode 80
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Remove Duplicates from Sorted Array II

> [!TIP]
> **🧠 Memory hook**
> Allow two copies: write x unless it equals **nums[k − 2]**, the value two slots back in the written part.
> **Mantra: k < 2 or x ≠ nums[k − 2] → write**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=1) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
nums is sorted. Keep at most two copies of each value in place and return the new length.

## Key insight
If x equals the value two slots back, the two slots in between are also x (sorted), so a third copy would appear.

## Approach: Read and write pointers
```java
// Keeps at most two copies of each value and returns the new length
int removeDuplicates(int[] nums) {
    int k = 0;
    for (int x : nums)
        if (k < 2 || x != nums[k - 2]) nums[k++] = x;
    return k;
}
```

| Approach | Time | Space |
|---|---|---|
| Read and write pointers | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Generalise to at most m copies?</summary>

Compare with nums[k − m].

</details>


<details><summary>Why the written part, not the original?</summary>

The original may already be overwritten.

</details>


## Connected
- [Remove Duplicates from Sorted Array](Remove%20Duplicates%20from%20Sorted%20Array.md)
