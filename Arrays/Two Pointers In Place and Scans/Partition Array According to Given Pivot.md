---
topic: Two Pointers In Place and Scans
pattern: [Read and write, Stable partition]
source: LeetCode 2161
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Partition Array According to Given Pivot

> [!TIP]
> **🧠 Memory hook**
> Fill **smaller values from the front** (reading left to right) and **larger values from the back** (reading right to left) in the same loop; pivots fill the middle.
> **Mantra: i reads forward → lo · j reads backward → hi · pivots in [lo, hi]**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=4) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
Rearrange nums so values < pivot come first, then values == pivot, then values > pivot, keeping the relative order inside the < and > groups.

## Key insight
Reading the larger values from the back and writing them from the back keeps their order.

## Approach: Two write pointers
```java
// Places smaller values from the front, larger from the back, and pivots in between, keeping order
int[] pivotArray(int[] nums, int pivot) {
    int n = nums.length;
    int[] result = new int[n];
    int lo = 0, hi = n - 1;
    for (int i = 0, j = n - 1; i < n; i++, j--) {
        if (nums[i] < pivot) result[lo++] = nums[i];
        if (nums[j] > pivot) result[hi--] = nums[j];
    }
    while (lo <= hi) result[lo++] = pivot;
    return result;
}
```

| Approach | Time | Space |
|---|---|---|
| Two write pointers | O(n) | O(n) output |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why read backward for larger values?</summary>

Back to back keeps their order.

</details>


<details><summary>In place and stable?</summary>

Not in O(n) time; this needs the output array.

</details>


## Connected
- [Sort Colors](Sort%20Colors.md)
