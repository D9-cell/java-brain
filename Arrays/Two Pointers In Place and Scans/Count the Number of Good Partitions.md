---
topic: Two Pointers In Place and Scans
pattern: [Furthest reach, Counting]
source: LeetCode 2963
difficulty: Hard
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Count the Number of Good Partitions

> [!TIP]
> **🧠 Memory hook**
> Find the minimal blocks like Partition Labels. With **b blocks**, each of the b − 1 gaps is cut or not → **2^(b−1)**.
> **Mantra: i > end → new block, result × 2 · end = max(end, last[x])**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=15) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
A good partition splits nums into contiguous parts so no value appears in two parts. Count good partitions mod 10⁹ + 7.

## Key insight
Every good partition is a union of consecutive minimal blocks.

## Approach: Furthest reach + doubling
```java
// Doubles the count at every forced cut between minimal blocks
int numberOfGoodPartitions(int[] nums) {
    Map<Integer, Integer> last = new HashMap<>();
    for (int i = 0; i < nums.length; i++) last.put(nums[i], i);
    long result = 1;
    int end = 0;
    for (int i = 0; i < nums.length; i++) {
        if (i > end) result = result * 2 % MOD;
        end = Math.max(end, last.get(nums[i]));
    }
    return (int) result;
}
```

| Approach | Time | Space |
|---|---|---|
| Furthest reach + doubling | O(n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why 2^(b − 1)?</summary>

Each gap between blocks is independently cut or kept.

</details>


<details><summary>Link?</summary>

Partition Labels finds the same blocks.

</details>


## Connected
- [Partition Labels](Partition%20Labels.md)
