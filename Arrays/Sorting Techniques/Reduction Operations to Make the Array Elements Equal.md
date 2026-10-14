---
topic: Sorting Techniques
pattern: [Greedy scan, Levels]
source: LeetCode 1887
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Reduction Operations to Make the Array Elements Equal

> [!TIP]
> **🧠 Memory hook**
> Each element steps down **once per smaller distinct value** below it. Sort and add the current level.
> **Mantra: value changes → level++ · ops += level**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html#p=8) · **Pattern hub:** [Sorting Techniques - Pattern Map](Sorting%20Techniques%20-%20Pattern%20Map.md)

## Problem
One operation reduces one of the largest elements to the next largest distinct value. Return the operations to make all equal.

## Key insight
The element at distinct-value level L must pass through L lower levels to reach the minimum.

## Approach: Sort + levels
```java
// Adds, for each element, how many smaller distinct values lie below it
int reductionOperations(int[] nums) {
    Arrays.sort(nums);
    int ops = 0, level = 0;
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] != nums[i - 1]) level++;
        ops += level;
    }
    return ops;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + levels | O(n log n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>What is a level?</summary>

The number of distinct values smaller than it.

</details>


<details><summary>Descending view?</summary>

Each time the value drops, everything above moves down once more.

</details>


## Connected
- [Minimum Increment to Make Array Unique](Minimum%20Increment%20to%20Make%20Array%20Unique.md)
