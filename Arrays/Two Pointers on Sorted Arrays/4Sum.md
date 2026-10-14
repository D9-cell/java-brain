---
topic: Two Pointers on Sorted Arrays
pattern: [k-Sum recursion, Two pointers]
source: LeetCode 18
difficulty: Medium
companies: [Amazon]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# 4Sum

> [!TIP]
> **🧠 Memory hook**
> **k-Sum peels one number at a time** until it becomes Two Sum II. Skip equal starts at every level.
> **Mantra: kSum(k) = fix nums[i] + kSum(k − 1) · base: two pointers**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=5) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
Return all distinct quadruplets that sum to target.

## Key insight
Targets can reach ±4·10⁹, so pass the remaining target as long. The same code solves 3Sum, 5Sum, any k.

## Approach: Generalised k-Sum
```java
// Returns every distinct quadruplet that sums to target
List<List<Integer>> fourSum(int[] nums, int target) {
    Arrays.sort(nums);
    return kSum(nums, target, 0, 4);
}

// Reduces k-sum to (k-1)-sum by fixing the smallest element
List<List<Integer>> kSum(int[] nums, long target, int start, int k) {
    if (k == 2) return twoSumAll(nums, target, start);
    List<List<Integer>> result = new ArrayList<>();
    for (int i = start; i < nums.length - k + 1; i++) {
        if (i > start && nums[i] == nums[i - 1]) continue;
        for (List<Integer> rest : kSum(nums, target - nums[i], i + 1, k - 1)) {
            List<Integer> list = new ArrayList<>();
            list.add(nums[i]);
            list.addAll(rest);
            result.add(list);
        }
    }
    return result;
}

// Returns every distinct pair from start onward that sums to target
List<List<Integer>> twoSumAll(int[] nums, long target, int start) {
    List<List<Integer>> result = new ArrayList<>();
    int i = start, j = nums.length - 1;
    while (i < j) {
        long sum = (long) nums[i] + nums[j];
        if (sum < target || (i > start && nums[i] == nums[i - 1])) i++;
        else if (sum > target || (j < nums.length - 1 && nums[j] == nums[j + 1])) j--;
        else result.add(new ArrayList<>(List.of(nums[i++], nums[j--])));
    }
    return result;
}
```

| Approach | Time | Space |
|---|---|---|
| Generalised k-Sum | O(n^(k−1)) | O(k) recursion |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why long?</summary>

Four ints near 10⁹ overflow.

</details>


<details><summary>How are duplicates skipped in twoSumAll?</summary>

Move a pointer if it equals its previous neighbour.

</details>


## Connected
- [3Sum](3Sum.md)
- [4Sum II](../Hash%20Map%20Pair%20Counting/4Sum%20II.md)
