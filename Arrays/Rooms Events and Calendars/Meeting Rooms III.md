---
topic: Rooms Events and Calendars
pattern: [Heap of end times, Two heaps]
source: LeetCode 2402
difficulty: Hard
companies: [Google]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Meeting Rooms III

> [!TIP]
> **🧠 Memory hook**
> Two heaps: **free rooms by number**, **busy rooms by (end, number)**. Free every room that ended; if none is free, **delay the meeting** to the earliest-ending room.
> **Mantra: release ended → free heap · free → lowest room · else delay into earliest room**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Rooms%20Events%20and%20Calendars/Rooms%20Events%20and%20Calendars%20Animations.html#p=5) · **Pattern hub:** [Rooms Events and Calendars - Pattern Map](Rooms%20Events%20and%20Calendars%20-%20Pattern%20Map.md)

## Problem
n rooms, meetings with unique starts. Each meeting takes the lowest free room; if none is free it waits for the earliest room to free (keeping its length). Return the room that held the most meetings (lowest number on ties).

## Key insight
End times grow beyond int when meetings are delayed many times, so the busy heap stores long.

## Approach: Free heap + busy heap
```java
// Assigns meetings with a heap of free rooms and a heap of busy rooms by end time
int mostBooked(int n, int[][] meetings) {
    Arrays.sort(meetings, (a, b) -> Integer.compare(a[0], b[0]));
    PriorityQueue<Integer> free = new PriorityQueue<>();
    for (int r = 0; r < n; r++) free.add(r);
    PriorityQueue<long[]> busy = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
    int[] count = new int[n];
    for (int[] m : meetings) {
        while (!busy.isEmpty() && busy.peek()[0] <= m[0]) free.add((int) busy.poll()[1]);
        if (!free.isEmpty()) {
            int room = free.poll();
            busy.add(new long[]{m[1], room});
            count[room]++;
        } else {
            long[] next = busy.poll();
            busy.add(new long[]{next[0] + m[1] - m[0], next[1]});
            count[(int) next[1]]++;
        }
    }
    int best = 0;
    for (int r = 1; r < n; r++) if (count[r] > count[best]) best = r;
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Free heap + busy heap | O(m log m + m log n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why long?</summary>

Delayed ends can exceed 2³¹.

</details>


<details><summary>Tie on end time in busy?</summary>

Lower room number first.

</details>


## Connected
- [The Number of the Smallest Unoccupied Chair](The%20Number%20of%20the%20Smallest%20Unoccupied%20Chair.md)
- [Single-Threaded CPU](../../Heap/Single-Threaded%20CPU.md)
