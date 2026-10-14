---
topic: Rooms Events and Calendars
pattern: [Heap of end times, Two heaps]
source: LeetCode 1942
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# The Number of the Smallest Unoccupied Chair

> [!TIP]
> **🧠 Memory hook**
> Sort by arrival. Before seating, **return every chair whose friend has left** to a min-heap of free chairs; seat in the smallest.
> **Mantra: leaving.peek ≤ arrival → free chair · seat = min free or next new chair**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Rooms%20Events%20and%20Calendars/Rooms%20Events%20and%20Calendars%20Animations.html#p=6) · **Pattern hub:** [Rooms Events and Calendars - Pattern Map](Rooms%20Events%20and%20Calendars%20-%20Pattern%20Map.md)

## Problem
Friends arrive and leave at given times; each takes the smallest free chair (a chair freed at time t is usable at t). Return the chair of targetFriend.

## Key insight
Arrival times are distinct, so the target friend is found by its arrival time after sorting.

## Approach: Free heap + leaving heap
```java
// Frees chairs of friends who have left, then seats each arrival in the smallest free chair
int smallestChair(int[][] times, int targetFriend) {
    int targetArrival = times[targetFriend][0];
    Arrays.sort(times, (a, b) -> Integer.compare(a[0], b[0]));
    PriorityQueue<Integer> free = new PriorityQueue<>();
    PriorityQueue<int[]> leaving = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    int nextChair = 0;
    for (int[] t : times) {
        while (!leaving.isEmpty() && leaving.peek()[0] <= t[0]) free.add(leaving.poll()[1]);
        int chair = free.isEmpty() ? nextChair++ : free.poll();
        if (t[0] == targetArrival) return chair;
        leaving.add(new int[]{t[1], chair});
    }
    return -1;
}
```

| Approach | Time | Space |
|---|---|---|
| Free heap + leaving heap | O(n log n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why ≤ when freeing?</summary>

A chair freed at time t can be taken at t.

</details>


<details><summary>Why nextChair?</summary>

New chairs are only needed when no freed one exists.

</details>


## Connected
- [Meeting Rooms III](Meeting%20Rooms%20III.md)
