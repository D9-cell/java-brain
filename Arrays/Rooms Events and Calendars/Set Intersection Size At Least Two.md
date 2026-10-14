---
topic: Rooms Events and Calendars
pattern: [Sort by end, Greedy points]
source: LeetCode 757
difficulty: Hard
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Set Intersection Size At Least Two

> [!TIP]
> **🧠 Memory hook**
> Sort by end (ties: start descending). Keep the **two largest chosen points p1 < p2**. If an interval holds none, add its last two points; if it holds one, add its last point.
> **Mantra: start > p2 → add end − 1, end · start > p1 → add end**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Rooms%20Events%20and%20Calendars/Rooms%20Events%20and%20Calendars%20Animations.html#p=3) · **Pattern hub:** [Rooms Events and Calendars - Pattern Map](Rooms%20Events%20and%20Calendars%20-%20Pattern%20Map.md)

## Problem
Find the smallest set of integers such that every interval contains at least two of them.

## Key insight
Points as far right as possible help the most later intervals. Start descending on ties handles the shorter interval first, so its points also land in the longer one.

## Approach: Greedy right points
```java
// Sorts by end (start descending on ties) and adds the two largest points when needed
int intersectionSizeTwo(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[1] != b[1] ? Integer.compare(a[1], b[1]) : Integer.compare(b[0], a[0]));
    int size = 0, p1 = -1, p2 = -1;
    for (int[] in : intervals) {
        if (in[0] > p2) {
            size += 2;
            p1 = in[1] - 1;
            p2 = in[1];
        } else if (in[0] > p1) {
            size++;
            p1 = p2;
            p2 = in[1];
        }
    }
    return size;
}
```

| Approach | Time | Space |
|---|---|---|
| Greedy right points | O(n log n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why the rightmost points?</summary>

Later intervals end later, so right points are more useful.

</details>


<details><summary>Why start descending on equal ends?</summary>

The tighter interval decides the points first.

</details>


## Connected
- [Minimum Number of Arrows to Burst Balloons](../../Greedy/Intervals%20and%20Scheduling/Minimum%20Number%20of%20Arrows%20to%20Burst%20Balloons.md)
