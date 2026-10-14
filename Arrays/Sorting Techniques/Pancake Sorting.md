---
topic: Sorting Techniques
pattern: [Prefix flips]
source: LeetCode 969
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Pancake Sorting

> [!TIP]
> **🧠 Memory hook**
> For each size from n down: **flip the max to the top, then flip it down to the bottom** of the unsorted part.
> **Mantra: find max in [0, size) · flip(at) · flip(size − 1)**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html#p=2) · **Pattern hub:** [Sorting Techniques - Pattern Map](Sorting%20Techniques%20-%20Pattern%20Map.md)

## Problem
arr is a permutation of 1..n. Sort it using only prefix reversals and return the flip sizes (at most 10n flips).

## Key insight
Each size needs at most two flips, so the answer uses at most 2n flips.

## Approach: Max to top, then down
```java
// Flips the largest unsorted pancake to the top, then down to its place
List<Integer> pancakeSort(int[] arr) {
    List<Integer> flips = new ArrayList<>();
    for (int size = arr.length; size > 1; size--) {
        int at = 0;
        for (int i = 1; i < size; i++) if (arr[i] > arr[at]) at = i;
        if (at == size - 1) continue;
        if (at > 0) {
            flip(arr, at);
            flips.add(at + 1);
        }
        flip(arr, size - 1);
        flips.add(size);
    }
    return flips;
}

// Reverses arr[0..k]
void flip(int[] arr, int k) {
    for (int i = 0, j = k; i < j; i++, j--) {
        int t = arr[i];
        arr[i] = arr[j];
        arr[j] = t;
    }
}
```

| Approach | Time | Space |
|---|---|---|
| Max to top, then down | O(n²) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why skip when the max is already in place?</summary>

It saves two useless flips.

</details>


<details><summary>Flip size vs index?</summary>

Report k = index + 1.

</details>


## Connected
- [Sort an Array](Sort%20an%20Array.md)
