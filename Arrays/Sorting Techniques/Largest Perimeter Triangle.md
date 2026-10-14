---
topic: Sorting Techniques
pattern: [Neighbours after sorting]
source: LeetCode 976
difficulty: Easy
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Largest Perimeter Triangle

> [!TIP]
> **🧠 Memory hook**
> Sort. From the largest side down, the best partners are **the next two largest**. The first triple that works wins.
> **Mantra: sort · nums[i − 2] + nums[i − 1] > nums[i] → perimeter**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html#p=4) · **Pattern hub:** [Sorting Techniques - Pattern Map](Sorting%20Techniques%20-%20Pattern%20Map.md)

## Problem
Return the largest perimeter of a triangle with non-zero area made from three lengths, or 0.

## Key insight
If the two next-largest sides cannot beat nums[i], no smaller pair can either, so move down.

## Approach: Sort + scan from the top
```java
// Checks each side from the largest down with its two next-largest sides
int largestPerimeter(int[] nums) {
    Arrays.sort(nums);
    for (int i = nums.length - 1; i >= 2; i--)
        if (nums[i - 2] + nums[i - 1] > nums[i]) return nums[i - 2] + nums[i - 1] + nums[i];
    return 0;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + scan from the top | O(n log n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why only neighbours?</summary>

They are the largest possible partners.

</details>


<details><summary>Why stop at the first hit?</summary>

Later triples are all smaller.

</details>


## Connected
- [Valid Triangle Number](../Two%20Pointers%20on%20Sorted%20Arrays/Valid%20Triangle%20Number.md)
