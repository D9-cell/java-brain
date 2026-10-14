---
topic: Sorting Techniques
pattern: [Bucket sort, Pigeonhole]
source: LeetCode 164
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Maximum Gap

> [!TIP]
> **🧠 Memory hook**
> With n values in [lo, hi], the answer is at least **(hi − lo)/(n − 1)**. Use buckets that size: the max gap is **between buckets**, so keep only each bucket's min and max.
> **Mantra: size = (hi − lo)/(n − 1) · bucket min/max · gap = next min − prev max**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html#p=11) · **Pattern hub:** [Sorting Techniques - Pattern Map](Sorting%20Techniques%20-%20Pattern%20Map.md)

## Problem
Return the largest difference between successive elements in sorted order, in linear time and space.

## Key insight
Pigeonhole: the average gap is (hi − lo)/(n − 1), so some gap is at least that, and no gap inside one bucket can be bigger than the bucket size.

## Approach 1: Sort + scan
```java
// Sorts and returns the largest gap between neighbours
int maximumGapSort(int[] nums) {
    Arrays.sort(nums);
    int best = 0;
    for (int i = 1; i < nums.length; i++) best = Math.max(best, nums[i] - nums[i - 1]);
    return best;
}
```

## Approach 2: Pigeonhole buckets
```java
// Uses pigeonhole buckets so the largest gap is always between buckets
int maximumGap(int[] nums) {
    int n = nums.length;
    if (n < 2) return 0;
    int lo = Integer.MAX_VALUE, hi = Integer.MIN_VALUE;
    for (int x : nums) { lo = Math.min(lo, x); hi = Math.max(hi, x); }
    if (lo == hi) return 0;
    int size = Math.max(1, (hi - lo) / (n - 1));
    int buckets = (hi - lo) / size + 1;
    int[] bMin = new int[buckets], bMax = new int[buckets];
    Arrays.fill(bMin, Integer.MAX_VALUE);
    Arrays.fill(bMax, Integer.MIN_VALUE);
    for (int x : nums) {
        int b = (x - lo) / size;
        bMin[b] = Math.min(bMin[b], x);
        bMax[b] = Math.max(bMax[b], x);
    }
    int best = 0, prevMax = lo;
    for (int b = 0; b < buckets; b++) {
        if (bMin[b] == Integer.MAX_VALUE) continue;
        best = Math.max(best, bMin[b] - prevMax);
        prevMax = bMax[b];
    }
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + scan | O(n log n) | O(1) |
| Pigeonhole buckets | O(n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why ignore gaps inside a bucket?</summary>

They are smaller than the bucket size, which is ≤ the answer.

</details>


<details><summary>Why max(1, …)?</summary>

Avoid a zero bucket size.

</details>


## Connected
- [Widest Vertical Area Between Two Points Containing No Points](Widest%20Vertical%20Area%20Between%20Two%20Points%20Containing%20No%20Points.md)
- [Minimum Time Difference](Minimum%20Time%20Difference.md)
