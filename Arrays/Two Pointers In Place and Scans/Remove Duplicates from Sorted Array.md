---
topic: Two Pointers In Place and Scans
pattern: [Read and write]
source: LeetCode 26
difficulty: Easy
companies: [Amazon, Microsoft]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Remove Duplicates from Sorted Array

> [!TIP]
> **🧠 Memory hook**
> The reader walks every cell; the **writer only moves when a new value appears**.
> **Mantra: nums[i] ≠ last kept → nums[k++] = nums[i]**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=0) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
nums is sorted. Remove duplicates in place so each value appears once, and return the number of kept values k.

## Key insight
Sorted input puts equal values side by side, so comparing with the last kept value is enough.

## Approach: Read and write pointers
```java
// Keeps one copy of each value at the front and returns the new length
int removeDuplicates(int[] nums) {
    int k = 1;
    for (int i = 1; i < nums.length; i++)
        if (nums[i] != nums[k - 1]) nums[k++] = nums[i];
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
<details><summary>Why compare with nums[k − 1]?</summary>

It is the last value written.

</details>


<details><summary>What is past index k?</summary>

Anything; the judge ignores it.

</details>


## Connected
- [Remove Duplicates from Sorted Array II](Remove%20Duplicates%20from%20Sorted%20Array%20II.md)
