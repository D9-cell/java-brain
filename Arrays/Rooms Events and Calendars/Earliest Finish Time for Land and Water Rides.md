---
topic: Rooms Events and Calendars
pattern: [Two kinds, Greedy]
source: LeetCode 3633, 3635
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Earliest Finish Time for Land and Water Rides

> [!TIP]
> **🧠 Memory hook**
> Try both orders. For "land first": **finish a land ride as early as possible**, then pick the water ride that ends first from that moment.
> **Mantra: first = min(start + duration) · best = min(max(first, start2) + dur2) · try both orders**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Rooms%20Events%20and%20Calendars/Rooms%20Events%20and%20Calendars%20Animations.html#p=10) · **Pattern hub:** [Rooms Events and Calendars - Pattern Map](Rooms%20Events%20and%20Calendars%20-%20Pattern%20Map.md)

## Problem
Ride exactly one land ride and one water ride, in either order. A ride can start at its opening time or later. Return the earliest time you can finish both. (Part II has larger inputs.)

## Key insight
Whatever second ride is chosen, being free earlier never hurts, so the first ride should be the one that ends earliest. That makes it O(n + m), which also solves Part II.

## Approach: Greedy both orders
```java
// Tries both orders: finish the first kind as early as possible, then pick the best second ride
int earliestFinishTime(int[] landStart, int[] landDuration, int[] waterStart, int[] waterDuration) {
    return Math.min(finish(landStart, landDuration, waterStart, waterDuration),
                    finish(waterStart, waterDuration, landStart, landDuration));
}

// Takes the earliest-ending ride of the first kind, then the best ride of the second kind
int finish(int[] start1, int[] dur1, int[] start2, int[] dur2) {
    int first = Integer.MAX_VALUE;
    for (int i = 0; i < start1.length; i++) first = Math.min(first, start1[i] + dur1[i]);
    int best = Integer.MAX_VALUE;
    for (int j = 0; j < start2.length; j++) best = Math.min(best, Math.max(first, start2[j]) + dur2[j]);
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Greedy both orders | O(n + m) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why the earliest-ending first ride?</summary>

A later finish can only delay the second ride.

</details>


<details><summary>Brute force?</summary>

All pairs in both orders: O(n·m), fine for Part I.

</details>


## Connected
- [Two Best Non-Overlapping Events](Two%20Best%20Non-Overlapping%20Events.md)
