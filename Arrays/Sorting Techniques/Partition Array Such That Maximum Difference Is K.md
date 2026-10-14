---
topic: Sorting Techniques
pattern: [Greedy scan]
source: LeetCode 2294
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Partition Array Such That Maximum Difference Is K

> [!TIP]
> **🧠 Memory hook**
> Sort. A group starts at its **minimum** and takes everything up to **min + k**; the next value opens a new group.
> **Mantra: x − min > k → new group, min = x**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html#p=7) · **Pattern hub:** [Sorting Techniques - Pattern Map](Sorting%20Techniques%20-%20Pattern%20Map.md)

## Problem
Split nums into subsequences where each has max − min ≤ k. Return the fewest subsequences.

## Key insight
Subsequences may pick any elements, so sorting is allowed; then the groups are consecutive runs.

## Approach: Sort + greedy groups
```java
// Opens a new group whenever a sorted value is more than k above the group minimum
int partitionArray(int[] nums, int k) {
    Arrays.sort(nums);
    int groups = 1, min = nums[0];
    for (int x : nums) {
        if (x - min > k) {
            groups++;
            min = x;
        }
    }
    return groups;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + greedy groups | O(n log n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why take as much as possible?</summary>

Leaving a fitting value out can only add groups.

</details>


<details><summary>Same idea?</summary>

[Minimum Number of Arrows to Burst Balloons](../../Greedy/Intervals%20and%20Scheduling/Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons.md).

</details>


## Connected
- [Minimum Number of Arrows to Burst Balloons](../../Greedy/Intervals%20and%20Scheduling/Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons.md)
