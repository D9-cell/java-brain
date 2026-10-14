---
topic: Two Pointers In Place and Scans
pattern: [Partition by swapping]
source: LeetCode 905
difficulty: Easy
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Sort Array By Parity

> [!TIP]
> **🧠 Memory hook**
> Left pointer stops on an **odd**, right pointer stops on an **even**, then they swap.
> **Mantra: even at i → i++ · odd at j → j-- · else swap**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=3) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
Return nums with all even numbers before all odd numbers (any order inside each group).

## Key insight
It is the two-colour version of Sort Colors, the same as one partition step of quicksort.

## Approach: Two-ended swap
```java
// Moves even numbers to the front by swapping from both ends
int[] sortArrayByParity(int[] nums) {
    int i = 0, j = nums.length - 1;
    while (i < j) {
        if (nums[i] % 2 == 0) i++;
        else if (nums[j] % 2 == 1) j--;
        else {
            int t = nums[i];
            nums[i++] = nums[j];
            nums[j--] = t;
        }
    }
    return nums;
}
```

| Approach | Time | Space |
|---|---|---|
| Two-ended swap | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Stable version?</summary>

Write evens then odds into a new array.

</details>


<details><summary>Same idea?</summary>

Quicksort partition.

</details>


## Connected
- [Sort Colors](Sort%20Colors.md)
