---
topic: Two Pointers on Sorted Arrays
pattern: [Fix one + two pointers, Skip duplicates]
source: LeetCode 15
difficulty: Medium
companies: [Amazon, Meta, Microsoft]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# 3Sum

> [!TIP]
> **🧠 Memory hook**
> Sort. **Fix nums[k]**, then run Two Sum II for −nums[k] on the rest. Skip equal values so each triplet appears once.
> **Mantra: fix k · i, j from both ends · skip repeats on k, i and j**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=2) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
Return all distinct triplets [a, b, c] from nums with a + b + c == 0.

## Key insight
Sorting lets equal values sit next to each other, so skipping duplicates is a simple neighbour check instead of a set of lists.

## Approach: Sort + two pointers
```java
// Returns every distinct triplet that sums to zero
List<List<Integer>> threeSum(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();
    for (int k = 0; k < nums.length - 2; k++) {
        if (k > 0 && nums[k] == nums[k - 1]) continue;
        int i = k + 1, j = nums.length - 1;
        while (i < j) {
            int sum = nums[k] + nums[i] + nums[j];
            if (sum < 0) i++;
            else if (sum > 0) j--;
            else {
                result.add(List.of(nums[k], nums[i], nums[j]));
                while (i < j && nums[i] == nums[i + 1]) i++;
                while (i < j && nums[j] == nums[j - 1]) j--;
                i++;
                j--;
            }
        }
    }
    return result;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + two pointers | O(n²) | O(1) extra (besides output) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Where are duplicates skipped?</summary>

For k at the top, and for i and j after a hit.

</details>


<details><summary>Why not a set of triplets?</summary>

It works but costs memory and hashing; sorted skips are free.

</details>


## Connected
- [3Sum Closest](3Sum%20Closest.md)
- [4Sum](4Sum.md)
- [3Sum With Multiplicity](3Sum%20With%20Multiplicity.md)
