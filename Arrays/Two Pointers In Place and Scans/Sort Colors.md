---
topic: Two Pointers In Place and Scans
pattern: [Dutch national flag, Counting sort]
source: LeetCode 75
difficulty: Medium
companies: [Amazon, Microsoft, Adobe]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Sort Colors

> [!TIP]
> **🧠 Memory hook**
> Three zones: **0s before low, 1s up to mid, 2s after high**. A 0 swaps to low, a 2 swaps to high, a 1 just moves on.
> **Mantra: 0 → swap low, low++, mid++ · 1 → mid++ · 2 → swap high, high--**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=2) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
nums holds 0 (red), 1 (white) and 2 (blue). Sort it in place in one pass without a library sort.

## Key insight
After swapping with high, mid stays: the value that came back from the right has not been checked yet.

## Approach 1: Counting
Two passes: count, then rewrite.

```java
// Sorts 0s, 1s and 2s by counting them and rewriting the array
void sortColorsCount(int[] nums) {
    int[] count = new int[3];
    for (int x : nums) count[x]++;
    int k = 0;
    for (int c = 0; c < 3; c++)
        while (count[c]-- > 0) nums[k++] = c;
}
```

## Approach 2: Dutch national flag
```java
// Sorts 0s, 1s and 2s in one pass with the Dutch national flag pointers
void sortColors(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] == 0) swap(nums, low++, mid++);
        else if (nums[mid] == 1) mid++;
        else swap(nums, mid, high--);
    }
}

// Swaps two cells
void swap(int[] a, int i, int j) {
    int t = a[i];
    a[i] = a[j];
    a[j] = t;
}
```

| Approach | Time | Space |
|---|---|---|
| Counting | O(n) | O(1) |
| Dutch national flag | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why not mid++ after swapping a 2?</summary>

The value from high is unknown.

</details>


<details><summary>Why is mid++ safe after a 0 swap?</summary>

What comes from low is always a 1 (or the same cell).

</details>


## Connected
- [Sort Array By Parity](Sort%20Array%20By%20Parity.md)
- [Partition Array According to Given Pivot](Partition%20Array%20According%20to%20Given%20Pivot.md)
