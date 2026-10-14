---
topic: Sorting Techniques
pattern: [Neighbours after sorting, Counting]
source: LeetCode 539
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Minimum Time Difference

> [!TIP]
> **🧠 Memory hook**
> Turn times into minutes and mark them on a **1440-slot clock**. Neighbours give gaps; also check **last → first across midnight**.
> **Mantra: minutes · duplicate → 0 · neighbour gaps · first + 1440 − last**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html#p=10) · **Pattern hub:** [Sorting Techniques - Pattern Map](Sorting%20Techniques%20-%20Pattern%20Map.md)

## Problem
Given "HH:MM" time points, return the minimum difference in minutes between any two.

## Key insight
With only 1440 possible minutes, marking them is a counting sort; more than 1440 points means a duplicate.

## Approach: Minute buckets
```java
// Marks minutes of the day and scans for the closest pair, including across midnight
int findMinDifference(List<String> timePoints) {
    boolean[] seen = new boolean[1440];
    for (String t : timePoints) {
        int m = Integer.parseInt(t.substring(0, 2)) * 60 + Integer.parseInt(t.substring(3));
        if (seen[m]) return 0;
        seen[m] = true;
    }
    int first = -1, prev = -1, best = Integer.MAX_VALUE;
    for (int m = 0; m < 1440; m++) {
        if (!seen[m]) continue;
        if (prev >= 0) best = Math.min(best, m - prev);
        else first = m;
        prev = m;
    }
    return Math.min(best, first + 1440 - prev);
}
```

| Approach | Time | Space |
|---|---|---|
| Minute buckets | O(n + 1440) | O(1440) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why the midnight check?</summary>

23:59 and 00:00 are 1 minute apart.

</details>


<details><summary>Sort version?</summary>

Sort minutes and compare neighbours: O(n log n).

</details>


## Connected
- [Maximum Gap](Maximum%20Gap.md)
