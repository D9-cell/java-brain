---
topic: Merging Intervals
pattern: [Covering]
source: LeetCode 1288
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Remove Covered Intervals

> [!TIP]
> **🧠 Memory hook**
> Sort by start up, **end down**. An interval survives only if its end **beats the furthest end so far**.
> **Mantra: sort (start ↑, end ↓) · end > maxEnd → keep**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Merging%20Intervals/Merging%20Intervals%20Animations.html#p=3) · **Pattern hub:** [Merging Intervals - Pattern Map](Merging%20Intervals%20-%20Pattern%20Map.md)

## Problem
Remove intervals covered by another ([a, b] is covered by [c, d] if c ≤ a and b ≤ d). Return the number left.

## Key insight
Every earlier interval starts no later, so the current one is covered exactly when some earlier end reaches it. Equal starts put the longer first so it covers the shorter.

## Approach: Sort + furthest end
```java
// Sorts by start, longer first, and counts intervals that reach past the furthest end
int removeCoveredIntervals(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(b[1], a[1]));
    int kept = 0, maxEnd = 0;
    for (int[] in : intervals) {
        if (in[1] > maxEnd) {
            kept++;
            maxEnd = in[1];
        }
    }
    return kept;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + furthest end | O(n log n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why end descending on ties?</summary>

The longer one must come first to cover the shorter.

</details>


<details><summary>Covered test?</summary>

end ≤ maxEnd.

</details>


## Connected
- [Merge Intervals](Merge%20Intervals.md)
