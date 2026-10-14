---
topic: Two Pointers on Sorted Arrays
pattern: [Two arrays]
source: LeetCode 1855
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Maximum Distance Between a Pair of Values

> [!TIP]
> **🧠 Memory hook**
> Both arrays are **non-increasing**. If nums1[i] > nums2[j], move i (it only gets smaller); otherwise record j − i and push j further.
> **Mantra: too big → i++ · ok → best = j − i, j++**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=13) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
A pair (i, j) is valid when i ≤ j and nums1[i] ≤ nums2[j]. Return the max distance j − i over valid pairs, or 0.

## Key insight
When i grows, nums1[i] shrinks, so the j reached so far stays valid; neither pointer ever moves back.

## Approach: Two pointers
```java
// Returns max j - i with i <= j and nums1[i] <= nums2[j] on two non-increasing arrays
int maxDistance(int[] nums1, int[] nums2) {
    int i = 0, j = 0, best = 0;
    while (i < nums1.length && j < nums2.length) {
        if (nums1[i] > nums2[j]) i++;
        else {
            best = Math.max(best, j - i);
            j++;
        }
    }
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Two pointers | O(n + m) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why does i ≤ j hold automatically?</summary>

A pair with j < i gives a negative distance and never wins.

</details>


<details><summary>Binary search option?</summary>

For each i, binary search the last j: O(n log m).

</details>


## Connected
- [Successful Pairs of Spells and Potions](../Rotated%20Arrays%20and%20Sorted%20Queries/Successful%20Pairs%20of%20Spells%20and%20Potions.md)
