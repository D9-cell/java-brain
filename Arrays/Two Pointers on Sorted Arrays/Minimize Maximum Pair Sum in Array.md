---
topic: Two Pointers on Sorted Arrays
pattern: [Smallest with largest]
source: LeetCode 1877
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Minimize Maximum Pair Sum in Array

> [!TIP]
> **🧠 Memory hook**
> Pair the **smallest with the largest**, the second smallest with the second largest, and so on.
> **Mantra: sort · pair ends · max of pair sums**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=10) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
Split nums (even length) into pairs so that the largest pair sum is as small as possible. Return it.

## Key insight
The largest value needs the smallest partner; any other partner only makes its sum bigger. Repeat on what remains.

## Approach: Sort + pair ends
```java
// Pairs the smallest with the largest and returns the biggest pair sum
int minPairSum(int[] nums) {
    Arrays.sort(nums);
    int best = 0;
    for (int i = 0, j = nums.length - 1; i < j; i++, j--) best = Math.max(best, nums[i] + nums[j]);
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + pair ends | O(n log n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Exchange argument?</summary>

Swapping partners to pair max with min never raises the maximum.

</details>


<details><summary>Counting-sort speedup?</summary>

Values ≤ 10⁵, so walk a count array from both ends.

</details>


## Connected
- [Divide Players Into Teams of Equal Skill](Divide%20Players%20Into%20Teams%20of%20Equal%20Skill.md)
