---
topic: Sorting Techniques
pattern: [Merge sort counting]
source: LeetCode 315
difficulty: Hard
companies: [Google, Amazon]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Count of Smaller Numbers After Self

> [!TIP]
> **🧠 Memory hook**
> During merge sort, **every right-half value that jumps ahead of a left value is smaller and to its right**. Count those jumps.
> **Mantra: right first → movedRight++ · left placed → count += movedRight**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html#p=12) · **Pattern hub:** [Sorting Techniques - Pattern Map](Sorting%20Techniques%20-%20Pattern%20Map.md)

## Problem
Return counts where counts[i] is the number of smaller elements to the right of nums[i].

## Key insight
Sort indices, not values, so counts land on the original positions. A Fenwick tree over value ranks is the other O(n log n) method.

## Approach: Merge sort on indices
```java
// Merge sorts indices and counts right-half elements that jump ahead of each left element
List<Integer> countSmaller(int[] nums) {
    int n = nums.length;
    int[] idx = new int[n], count = new int[n];
    for (int i = 0; i < n; i++) idx[i] = i;
    sortCount(nums, idx, new int[n], count, 0, n - 1);
    List<Integer> result = new ArrayList<>();
    for (int c : count) result.add(c);
    return result;
}

// Sorts idx[lo..hi] by value, adding to count[i] each smaller value from the right half
void sortCount(int[] nums, int[] idx, int[] tmp, int[] count, int lo, int hi) {
    if (lo >= hi) return;
    int mid = (lo + hi) >>> 1;
    sortCount(nums, idx, tmp, count, lo, mid);
    sortCount(nums, idx, tmp, count, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo, movedRight = 0;
    while (i <= mid && j <= hi) {
        if (nums[idx[j]] < nums[idx[i]]) {
            movedRight++;
            tmp[k++] = idx[j++];
        } else {
            count[idx[i]] += movedRight;
            tmp[k++] = idx[i++];
        }
    }
    while (i <= mid) {
        count[idx[i]] += movedRight;
        tmp[k++] = idx[i++];
    }
    while (j <= hi) tmp[k++] = idx[j++];
    System.arraycopy(tmp, lo, idx, lo, hi - lo + 1);
}
```

| Approach | Time | Space |
|---|---|---|
| Merge sort on indices | O(n log n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why sort indices?</summary>

Counts must go back to original positions.

</details>


<details><summary>Why strict < for the right side?</summary>

Equal values are not smaller.

</details>


## Connected
- [Sort an Array](Sort%20an%20Array.md)
- [Count Good Triplets in an Array](../../Segment%20Tree/Count%20Good%20Triplets%20in%20an%20Array.md)
- [Count Number of Teams](../Hash%20Map%20Pair%20Counting/Count%20Number%20of%20Teams.md)
