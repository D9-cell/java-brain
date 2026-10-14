---
topic: Sorting Techniques
pattern: [Merge sort, Counting sort]
source: LeetCode 912
difficulty: Medium
companies: [Amazon, Microsoft]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Sort an Array

> [!TIP]
> **🧠 Memory hook**
> Merge sort: **split, sort each half, merge by taking the smaller front**. Counting sort when the value range is small.
> **Mantra: split · sort halves · merge smaller front · copy back**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html#p=0) · **Pattern hub:** [Sorting Techniques - Pattern Map](Sorting%20Techniques%20-%20Pattern%20Map.md)

## Problem
Sort nums ascending in O(n log n) time without using a built-in sort.

## Key insight
Quicksort can hit O(n²) on crafted tests; merge sort is always O(n log n). Values lie in [−5·10⁴, 5·10⁴], so counting sort is also linear.

## Approach 1: Merge sort
```java
// Sorts with top-down merge sort
int[] sortArray(int[] nums) {
    mergeSort(nums, new int[nums.length], 0, nums.length - 1);
    return nums;
}

// Sorts nums[lo..hi] by sorting both halves and merging them
void mergeSort(int[] nums, int[] tmp, int lo, int hi) {
    if (lo >= hi) return;
    int mid = (lo + hi) >>> 1;
    mergeSort(nums, tmp, lo, mid);
    mergeSort(nums, tmp, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) tmp[k++] = nums[i] <= nums[j] ? nums[i++] : nums[j++];
    while (i <= mid) tmp[k++] = nums[i++];
    while (j <= hi) tmp[k++] = nums[j++];
    System.arraycopy(tmp, lo, nums, lo, hi - lo + 1);
}
```

## Approach 2: Counting sort
Count every value with an offset for negatives, then write them back in order.

```java
// Sorts with counting sort over the value range -50000..50000
int[] sortArrayCounting(int[] nums) {
    int offset = 50000;
    int[] count = new int[2 * offset + 1];
    for (int x : nums) count[x + offset]++;
    int k = 0;
    for (int v = 0; v < count.length; v++)
        while (count[v]-- > 0) nums[k++] = v - offset;
    return nums;
}
```

| Approach | Time | Space |
|---|---|---|
| Merge sort | O(n log n) | O(n) |
| Counting sort | O(n + range) | O(range) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why <= in the merge?</summary>

Equal values keep their order (stable).

</details>


<details><summary>Why >>> 1?</summary>

No overflow for large lo + hi.

</details>


## Connected
- [Count of Smaller Numbers After Self](Count%20of%20Smaller%20Numbers%20After%20Self.md)
- [Sort Colors](../Two%20Pointers%20In%20Place%20and%20Scans/Sort%20Colors.md)
