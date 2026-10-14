---
topic: Rooms Events and Calendars
pattern: [Earliest deadline first, Heap]
source: LeetCode 1353
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Maximum Number of Events That Can Be Attended

> [!TIP]
> **🧠 Memory hook**
> Go day by day. Add events that start today, drop expired ones, then **attend the open event that ends soonest**.
> **Mantra: add starts · drop ended · poll min end · attended++**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Rooms%20Events%20and%20Calendars/Rooms%20Events%20and%20Calendars%20Animations.html#p=7) · **Pattern hub:** [Rooms Events and Calendars - Pattern Map](Rooms%20Events%20and%20Calendars%20-%20Pattern%20Map.md)

## Problem
events[i] = [start, end]; you may attend one event per day, on any day within its range. Return the maximum number attended.

## Key insight
Exchange argument: the event with the nearest deadline has the fewest days left, so serving it first never hurts.

## Approach: Day sweep + min-heap
```java
// Each day, attends the open event that ends soonest
int maxEvents(int[][] events) {
    Arrays.sort(events, (a, b) -> Integer.compare(a[0], b[0]));
    PriorityQueue<Integer> ends = new PriorityQueue<>();
    int i = 0, n = events.length, attended = 0, lastDay = 0;
    for (int[] e : events) lastDay = Math.max(lastDay, e[1]);
    for (int day = 1; day <= lastDay; day++) {
        while (i < n && events[i][0] == day) ends.add(events[i++][1]);
        while (!ends.isEmpty() && ends.peek() < day) ends.poll();
        if (!ends.isEmpty()) {
            ends.poll();
            attended++;
        }
    }
    return attended;
}
```

| Approach | Time | Space |
|---|---|---|
| Day sweep + min-heap | O((n + D) log n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why the soonest end?</summary>

Others can still be attended later.

</details>


<details><summary>Skip empty days faster?</summary>

Jump day to the next start when the heap is empty.

</details>


## Connected
- [Maximum Number of Events That Can Be Attended II](Maximum%20Number%20of%20Events%20That%20Can%20Be%20Attended%20II.md)
