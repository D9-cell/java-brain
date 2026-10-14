---
topic: Two Pointers on Sorted Arrays
pattern: [Fix the largest, Count a block]
source: LeetCode 611
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Valid Triangle Number

> [!TIP]
> **🧠 Memory hook**
> Fix the **longest side k**. If nums[i] + nums[j] > nums[k], **every i between i and j works too** → add j − i and move j.
> **Mantra: fix k · ok → count += j − i, j-- · else i++**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=6) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
Count triples that can form a triangle (sum of any two sides > third).

## Key insight
In sorted order only the two shorter sides need to beat the longest; the other two checks are automatic.

## Approach: Sort + fix largest
```java
// Counts triples that can form a triangle by fixing the longest side
int triangleNumber(int[] nums) {
    Arrays.sort(nums);
    int count = 0;
    for (int k = nums.length - 1; k >= 2; k--) {
        int i = 0, j = k - 1;
        while (i < j) {
            if (nums[i] + nums[j] > nums[k]) {
                count += j - i;
                j--;
            } else i++;
        }
    }
    return count;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + fix largest | O(n²) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why j − i?</summary>

Increasing i keeps the sum above nums[k].

</details>


<details><summary>Slower option?</summary>

Binary search the last valid j for each (i, k): O(n² log n).

</details>


## Connected
- [Largest Perimeter Triangle](../Sorting%20Techniques/Largest%20Perimeter%20Triangle.md)
