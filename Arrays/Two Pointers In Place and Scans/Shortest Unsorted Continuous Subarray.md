---
topic: Two Pointers In Place and Scans
pattern: [Running max and min]
source: LeetCode 581
difficulty: Medium
companies: [Amazon]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Shortest Unsorted Continuous Subarray

> [!TIP]
> **🧠 Memory hook**
> Going right, the **last element smaller than the running max** is the end. Going left, the **last element larger than the running min** is the start.
> **Mantra: end = last i with nums[i] < max · start = last i (from right) with nums[i] > min**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=13) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
Find the shortest subarray which, if sorted, makes the whole array sorted. Return its length.

## Key insight
Anything below the max seen before it is out of place, and so is anything above the min seen after it.

## Approach: One pass both ways
```java
// Finds the last index below the running max and the first above the running min
int findUnsortedSubarray(int[] nums) {
    int n = nums.length, end = -1, start = 0;
    int max = Integer.MIN_VALUE, min = Integer.MAX_VALUE;
    for (int i = 0; i < n; i++) {
        max = Math.max(max, nums[i]);
        if (nums[i] < max) end = i;
        min = Math.min(min, nums[n - 1 - i]);
        if (nums[n - 1 - i] > min) start = n - 1 - i;
    }
    return end == -1 ? 0 : end - start + 1;
}
```

| Approach | Time | Space |
|---|---|---|
| One pass both ways | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Sorting version?</summary>

Compare with a sorted copy: O(n log n).

</details>


<details><summary>Already sorted?</summary>

end stays −1 → 0.

</details>


## Connected
- [Shortest Subarray to be Removed to Make Array Sorted](Shortest%20Subarray%20to%20be%20Removed%20to%20Make%20Array%20Sorted.md)
