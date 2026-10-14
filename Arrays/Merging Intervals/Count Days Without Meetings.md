---
topic: Merging Intervals
pattern: [Merge running block]
source: LeetCode 3169
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Count Days Without Meetings

> [!TIP]
> **🧠 Memory hook**
> Sort by start and keep the **furthest end**. A start beyond end + 1 opens a **free gap**; days after the last end are free too.
> **Mantra: gap = start − end − 1 · end = max · + days − end**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Merging%20Intervals/Merging%20Intervals%20Animations.html#p=4) · **Pattern hub:** [Merging Intervals - Pattern Map](Merging%20Intervals%20-%20Pattern%20Map.md)

## Problem
Days run 1..days; meetings are inclusive day ranges that may overlap. Count days with no meeting.

## Key insight
This is merging without storing the blocks: only the gaps between them matter.

## Approach: Sort + furthest end
```java
// Adds the gaps between merged meeting blocks
int countDays(int days, int[][] meetings) {
    Arrays.sort(meetings, (a, b) -> Integer.compare(a[0], b[0]));
    int free = 0, end = 0;
    for (int[] m : meetings) {
        if (m[0] > end + 1) free += m[0] - end - 1;
        end = Math.max(end, m[1]);
    }
    return free + days - end;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + furthest end | O(m log m) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why start end at 0?</summary>

Days begin at 1, so day 1 is free if the first meeting starts later.

</details>


<details><summary>Tail?</summary>

days − end.

</details>


## Connected
- [Merge Intervals](Merge%20Intervals.md)
