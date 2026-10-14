---
topic: Rooms Events and Calendars
pattern: [Take or skip, Binary search]
source: LeetCode 1751
difficulty: Hard
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Maximum Number of Events That Can Be Attended II

> [!TIP]
> **🧠 Memory hook**
> Sort by start. For event i: **skip** it, or **take** it and jump to the first event starting after its end, with one less pick.
> **Mantra: dp[i][j] = max(dp[i + 1][j], value + dp[next[i]][j − 1])**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Rooms%20Events%20and%20Calendars/Rooms%20Events%20and%20Calendars%20Animations.html#p=8) · **Pattern hub:** [Rooms Events and Calendars - Pattern Map](Rooms%20Events%20and%20Calendars%20-%20Pattern%20Map.md)

## Problem
events[i] = [start, end, value], inclusive days. Attend at most k non-overlapping events (one event ending on day d blocks events starting on d). Return the max value.

## Key insight
next[i] is found once per event by binary search, so the DP is O(n·k) after O(n log n) setup.

## Approach: DP + binary search
```java
// Returns the best total value of at most k non-overlapping events with take-or-skip DP
int maxValue(int[][] events, int k) {
    int n = events.length;
    Arrays.sort(events, (a, b) -> Integer.compare(a[0], b[0]));
    int[] next = new int[n];
    for (int i = 0; i < n; i++) next[i] = firstStartAfter(events, events[i][1]);
    int[][] dp = new int[n + 1][k + 1];
    for (int i = n - 1; i >= 0; i--)
        for (int j = 1; j <= k; j++)
            dp[i][j] = Math.max(dp[i + 1][j], events[i][2] + dp[next[i]][j - 1]);
    return dp[0][k];
}

// Binary searches the first event whose start is after day
int firstStartAfter(int[][] events, int day) {
    int lo = 0, hi = events.length;
    while (lo < hi) {
        int mid = (lo + hi) >>> 1;
        if (events[mid][0] > day) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
```

| Approach | Time | Space |
|---|---|---|
| DP + binary search | O(n log n + n·k) | O(n·k) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why start > end in the search?</summary>

Inclusive days: starting on the end day overlaps.

</details>


<details><summary>k = 2 special case?</summary>

[Two Best Non-Overlapping Events](Two%20Best%20Non-Overlapping%20Events.md).

</details>


## Connected
- [Two Best Non-Overlapping Events](Two%20Best%20Non-Overlapping%20Events.md)
- [Maximum Profit in Job Scheduling](../../DP/Scheduling%20and%20Partitions/Maximum%20Profit%20in%20Job%20Scheduling.md)
