---
topic: Sorting Techniques
pattern: [Greedy scan, Counting]
source: LeetCode 945
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Minimum Increment to Make Array Unique

> [!TIP]
> **🧠 Memory hook**
> Sort. Each value must be **at least previous + 1**; raise it there and pay the difference.
> **Mantra: nums[i] ≤ prev → raise to prev + 1, moves += gap**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html#p=6) · **Pattern hub:** [Sorting Techniques - Pattern Map](Sorting%20Techniques%20-%20Pattern%20Map.md)

## Problem
In one move you increment any element by 1. Return the minimum moves to make all values unique.

## Key insight
Giving each sorted element the smallest free value above the previous one is optimal (exchange argument). With counts, extra copies carry up to the next value.

## Approach 1: Sort + raise
```java
// Raises each sorted value to one more than the previous when needed
int minIncrementForUnique(int[] nums) {
    Arrays.sort(nums);
    int moves = 0;
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] <= nums[i - 1]) {
            moves += nums[i - 1] + 1 - nums[i];
            nums[i] = nums[i - 1] + 1;
        }
    }
    return moves;
}
```

## Approach 2: Counting carry
```java
// Carries the extra copies of each value up to the next value with counts
int minIncrementForUniqueCount(int[] nums) {
    int max = 0;
    for (int x : nums) max = Math.max(max, x);
    int[] count = new int[max + nums.length + 1];
    for (int x : nums) count[x]++;
    int moves = 0;
    for (int v = 0; v < count.length - 1; v++) {
        if (count[v] > 1) {
            int extra = count[v] - 1;
            moves += extra;
            count[v + 1] += extra;
        }
    }
    return moves;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + raise | O(n log n) | O(1) |
| Counting carry | O(n + max) | O(n + max) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why size max + n?</summary>

Carried copies can rise up to n above the maximum.

</details>


<details><summary>Why is sorted greedy optimal?</summary>

Swapping targets between two elements never lowers the cost.

</details>


## Connected
- [Reduction Operations to Make the Array Elements Equal](Reduction%20Operations%20to%20Make%20the%20Array%20Elements%20Equal.md)
