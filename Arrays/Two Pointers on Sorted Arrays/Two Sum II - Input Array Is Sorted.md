---
topic: Two Pointers on Sorted Arrays
pattern: [Opposite ends]
source: LeetCode 167
difficulty: Medium
companies: [Amazon]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Two Sum II - Input Array Is Sorted

> [!TIP]
> **🧠 Memory hook**
> One pointer at each end. **Sum too small → left moves right, too big → right moves left.**
> **Mantra: sum < t → i++ · sum > t → j-- · equal → done**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=1) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
numbers is sorted in non-decreasing order. Return the 1-based indices [i, j] of two numbers that add up to target, using O(1) extra space.

## Key insight
If numbers[i] + numbers[j] < target, numbers[i] cannot pair with anything (j is already the largest), so it is dropped. The mirror argument drops j.

## Approach: Opposite-end pointers
```java
// Returns 1-based indices of the pair summing to target in a sorted array
int[] twoSumSorted(int[] numbers, int target) {
    int i = 0, j = numbers.length - 1;
    while (i < j) {
        int sum = numbers[i] + numbers[j];
        if (sum == target) return new int[]{i + 1, j + 1};
        if (sum < target) i++;
        else j--;
    }
    return new int[0];
}
```

| Approach | Time | Space |
|---|---|---|
| Opposite-end pointers | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why can i be dropped when the sum is small?</summary>

Its best partner, the largest number, is still too small.

</details>


<details><summary>Why 1-based?</summary>

The problem asks for it: return i + 1, j + 1.

</details>


## Connected
- [Two Sum](Two%20Sum.md)
- [3Sum](3Sum.md)
