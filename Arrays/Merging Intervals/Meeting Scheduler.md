---
topic: Merging Intervals
pattern: [Two lists, advance earlier end]
source: LeetCode 1229
difficulty: Medium
companies: [Amazon, Uber]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Meeting Scheduler

> [!TIP]
> **🧠 Memory hook**
> Sort both calendars. **Overlap = [max starts, min ends]**; if it is long enough, answer. Otherwise advance the slot that ends first.
> **Mantra: overlap ≥ duration → [lo, lo + d] · else advance the earlier end**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Merging%20Intervals/Merging%20Intervals%20Animations.html#p=8) · **Pattern hub:** [Merging Intervals - Pattern Map](Merging%20Intervals%20-%20Pattern%20Map.md)

## Problem
Given two people's free slots and a duration, return the earliest common slot [start, start + duration], or an empty list.

## Key insight
It is Interval List Intersections with a length check, and the first match is the earliest.

## Approach: Sort + two pointers
```java
// Walks both sorted calendars and returns the first overlap long enough
List<Integer> minAvailableDuration(int[][] slots1, int[][] slots2, int duration) {
    Arrays.sort(slots1, (a, b) -> Integer.compare(a[0], b[0]));
    Arrays.sort(slots2, (a, b) -> Integer.compare(a[0], b[0]));
    int i = 0, j = 0;
    while (i < slots1.length && j < slots2.length) {
        int lo = Math.max(slots1[i][0], slots2[j][0]);
        int hi = Math.min(slots1[i][1], slots2[j][1]);
        if (hi - lo >= duration) return List.of(lo, lo + duration);
        if (slots1[i][1] < slots2[j][1]) i++;
        else j++;
    }
    return List.of();
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + two pointers | O(n log n + m log m) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why is the first match the earliest?</summary>

Overlaps are visited in time order.

</details>


<details><summary>Heap version?</summary>

Push all slots with length ≥ d; adjacent overlap check.

</details>


## Connected
- [Interval List Intersections](Interval%20List%20Intersections.md)
