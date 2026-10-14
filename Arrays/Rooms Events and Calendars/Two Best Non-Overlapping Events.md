---
topic: Rooms Events and Calendars
pattern: [Binary search, Suffix maximum]
source: LeetCode 2054
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Two Best Non-Overlapping Events

> [!TIP]
> **🧠 Memory hook**
> Sort by start and build a **suffix max of values**. For each event, binary search the first event starting after it ends; add that suffix max.
> **Mantra: bestFrom[i] = max value from i on · e + bestFrom[first start > end]**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Rooms%20Events%20and%20Calendars/Rooms%20Events%20and%20Calendars%20Animations.html#p=9) · **Pattern hub:** [Rooms Events and Calendars - Pattern Map](Rooms%20Events%20and%20Calendars%20-%20Pattern%20Map.md)

## Problem
events[i] = [start, end, value], inclusive. Choose at most two non-overlapping events to maximise the value sum.

## Key insight
bestFrom[n] = 0 covers "take just one event".

## Approach: Sort + suffix max + binary search
```java
// Pairs each event with the best event starting after it, using a suffix maximum
int maxTwoEvents(int[][] events) {
    int n = events.length;
    Arrays.sort(events, (a, b) -> Integer.compare(a[0], b[0]));
    int[] bestFrom = new int[n + 1];
    for (int i = n - 1; i >= 0; i--) bestFrom[i] = Math.max(bestFrom[i + 1], events[i][2]);
    int best = 0;
    for (int[] e : events) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (events[mid][0] > e[1]) hi = mid;
            else lo = mid + 1;
        }
        best = Math.max(best, e[2] + bestFrom[lo]);
    }
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + suffix max + binary search | O(n log n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why a suffix max?</summary>

Every event starting later is a valid partner.

</details>


<details><summary>Single event?</summary>

Partner bestFrom[n] = 0.

</details>


## Connected
- [Maximum Number of Events That Can Be Attended II](Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended%20II.md)
