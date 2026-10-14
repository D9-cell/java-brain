---
topic: Two Pointers In Place and Scans
pattern: [Sorted prefix and suffix]
source: LeetCode 1574
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Shortest Subarray to be Removed to Make Array Sorted

> [!TIP]
> **🧠 Memory hook**
> What is kept is a **sorted prefix plus a sorted suffix**. Walk the prefix with i and push j forward until arr[j] ≥ arr[i].
> **Mantra: suffix start j · for each prefix i: j until arr[j] ≥ arr[i] · remove j − i − 1**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=12) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
Remove one subarray (possibly empty) so the rest is non-decreasing. Return the shortest such length.

## Key insight
Both pointers only move forward: a larger arr[i] can only need a later j.

## Approach: Prefix and suffix pointers
```java
// Joins a sorted prefix to a sorted suffix with two pointers
int findLengthOfShortestSubarray(int[] arr) {
    int n = arr.length, j = n - 1;
    while (j > 0 && arr[j - 1] <= arr[j]) j--;
    if (j == 0) return 0;
    int best = j;
    for (int i = 0; i < n; i++) {
        if (i > 0 && arr[i] < arr[i - 1]) break;
        while (j < n && arr[j] < arr[i]) j++;
        best = Math.min(best, j - i - 1);
    }
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Prefix and suffix pointers | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Starting answer?</summary>

Remove the whole prefix: j.

</details>


<details><summary>When does i stop?</summary>

When the prefix stops being sorted.

</details>


## Connected
- [Shortest Unsorted Continuous Subarray](Shortest%20Unsorted%20Continuous%20Subarray.md)
