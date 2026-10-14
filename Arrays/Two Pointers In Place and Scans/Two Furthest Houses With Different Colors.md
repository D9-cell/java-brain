---
topic: Two Pointers In Place and Scans
pattern: [Squeeze the ends]
source: LeetCode 2078
difficulty: Easy
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Two Furthest Houses With Different Colors

> [!TIP]
> **🧠 Memory hook**
> The best pair always uses **an end house**. Pair house 0 with the furthest different colour, and the last house likewise.
> **Mantra: from 0: last j with a different colour · from n − 1: first i with a different colour**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=9) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
Return the maximum distance between two houses with different colours.

## Key insight
If neither end were in the best pair (i, j), one of the ends would differ from i or j and give a longer pair.

## Approach: Check both ends
```java
// Pairs each end with the furthest house of a different colour
int maxDistance(int[] colors) {
    int n = colors.length, best = 0;
    for (int j = n - 1; j > 0; j--)
        if (colors[j] != colors[0]) { best = j; break; }
    for (int i = 0; i < n - 1; i++)
        if (colors[i] != colors[n - 1]) { best = Math.max(best, n - 1 - i); break; }
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Check both ends | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why only the ends?</summary>

An end pairs with i or j for a longer distance.

</details>


<details><summary>Brute force?</summary>

All pairs, O(n²).

</details>


## Connected
- [Maximum Distance Between a Pair of Values](../Two%20Pointers%20on%20Sorted%20Arrays/Maximum%20Distance%20Between%20a%20Pair%20of%20Values.md)
