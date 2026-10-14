---
topic: Two Pointers on Sorted Arrays
pattern: [Hash map, Complements]
source: LeetCode 1
difficulty: Easy
companies: [Amazon, Google, Microsoft]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Two Sum

> [!TIP]
> **🧠 Memory hook**
> Walk once. For each x ask the map: **have I already seen target − x?** If not, store x with its index.
> **Mantra: need = target − x · seen? → answer · else store x**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=0) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
Return the indices of the two numbers in nums that add up to target. Exactly one answer exists and an element cannot be used twice.

## Key insight
The array is not sorted, so two pointers would need a sort that loses the indices. A map from value to index answers "is the partner here?" in O(1).

## Approach: One-pass hash map
```java
// Returns the indices of the two numbers that add up to target
int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        Integer j = seen.get(target - nums[i]);
        if (j != null) return new int[]{j, i};
        seen.put(nums[i], i);
    }
    return new int[0];
}
```

| Approach | Time | Space |
|---|---|---|
| One-pass hash map | O(n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why look up before storing?</summary>

So x never pairs with itself.

</details>


<details><summary>When do two pointers win?</summary>

When the array is already sorted: O(1) space (Two Sum II).

</details>


## Connected
- [Two Sum II - Input Array Is Sorted](Two%20Sum%20II%20-%20Input%20Array%20Is%20Sorted.md)
- [4Sum II](../Hash%20Map%20Pair%20Counting/4Sum%20II.md)
