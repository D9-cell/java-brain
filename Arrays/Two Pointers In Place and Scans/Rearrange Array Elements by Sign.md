---
topic: Two Pointers In Place and Scans
pattern: [Read and write]
source: LeetCode 2149
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Rearrange Array Elements by Sign

> [!TIP]
> **🧠 Memory hook**
> Two write pointers: positives go to **0, 2, 4, …**, negatives to **1, 3, 5, …**.
> **Mantra: positive → pos += 2 · negative → neg += 2**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=5) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
nums has equal numbers of positive and negative integers. Return an array that alternates positive, negative, … keeping each group's order.

## Key insight
The output slots are fixed by parity, so each write pointer jumps by 2.

## Approach: Two write pointers
```java
// Writes positives to even slots and negatives to odd slots in their original order
int[] rearrangeArray(int[] nums) {
    int[] result = new int[nums.length];
    int pos = 0, neg = 1;
    for (int x : nums) {
        if (x > 0) { result[pos] = x; pos += 2; }
        else { result[neg] = x; neg += 2; }
    }
    return result;
}
```

| Approach | Time | Space |
|---|---|---|
| Two write pointers | O(n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why start neg at 1?</summary>

The answer starts with a positive.

</details>


<details><summary>Unequal counts version?</summary>

Alternate while both remain, then append the rest.

</details>


## Connected
- [Partition Array According to Given Pivot](Partition%20Array%20According%20to%20Given%20Pivot.md)
