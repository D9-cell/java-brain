---
topic: Two Pointer Windows
pattern: [Sort then value window]
source: LeetCode 2009
difficulty: Hard
companies: [Google]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Minimum Number of Operations to Make Array Continuous

> [!TIP]
> **🧠 Memory hook**
> Keep as many values as possible. Sort the **distinct** values; for each start u[i], count values inside **[u[i], u[i] + n − 1]**.
> **Mantra: dedupe + sort · j until u[j] > u[i] + n − 1 · keep = j − i**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointer%20Windows/Two%20Pointer%20Windows%20Animations.html#p=6) · **Pattern hub:** [Two Pointer Windows - Pattern Map](Two%20Pointer%20Windows%20-%20Pattern%20Map.md)

## Problem
In one operation you replace any element with any integer. Make nums continuous (all distinct and max − min == n − 1) with the fewest operations.

## Key insight
The final array is a range of n consecutive integers. Values already inside that range stay; everything else (including duplicates) changes.

## Approach: Dedupe + sliding window
```java
// Keeps the most distinct values that fit in a range of length n
int minOperations(int[] nums) {
    int n = nums.length;
    int[] u = Arrays.stream(nums).sorted().distinct().toArray();
    int j = 0, keep = 0;
    for (int i = 0; i < u.length; i++) {
        while (j < u.length && u[j] <= u[i] + n - 1) j++;
        keep = Math.max(keep, j - i);
    }
    return n - keep;
}
```

| Approach | Time | Space |
|---|---|---|
| Dedupe + sliding window | O(n log n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why remove duplicates first?</summary>

Only one copy of a value can stay.

</details>


<details><summary>Why n − 1 and not u.length − 1?</summary>

The final range length depends on the original n.

</details>


## Connected
- [Minimum Difference Between Highest and Lowest of K Scores](Minimum%20Difference%20Between%20Highest%20and%20Lowest%20of%20K%20Scores.md)
