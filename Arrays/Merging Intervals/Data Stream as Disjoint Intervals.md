---
topic: Merging Intervals
pattern: [Runs as intervals, TreeMap]
source: LeetCode 352
difficulty: Hard
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Data Stream as Disjoint Intervals

> [!TIP]
> **🧠 Memory hook**
> TreeMap start → end. On add: **inside the left interval → nothing**; **touching left → extend it**; **touching right → absorb it**.
> **Mantra: floorEntry · join left (end == v − 1) · join right (start == v + 1)**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Merging%20Intervals/Merging%20Intervals%20Animations.html#p=7) · **Pattern hub:** [Merging Intervals - Pattern Map](Merging%20Intervals%20-%20Pattern%20Map.md)

## Problem
Design a class that takes non-negative integers one by one and returns the disjoint intervals covering all numbers seen so far.

## Key insight
LeetCode names the class SummaryRanges; here it is StreamRanges so it does not clash with the Summary Ranges note. Each add is O(log n).

## Approach: TreeMap of intervals
```java
// Keeps disjoint intervals in a TreeMap from start to end, merging on every add
static class StreamRanges {
    private final TreeMap<Integer, Integer> map = new TreeMap<>();

    // Adds a value, joining it with the neighbouring intervals it touches
    void addNum(int value) {
        Map.Entry<Integer, Integer> left = map.floorEntry(value);
        if (left != null && left.getValue() >= value) return;
        int start = value, end = value;
        if (left != null && left.getValue() == value - 1) {
            start = left.getKey();
            map.remove(start);
        }
        Integer right = map.get(value + 1);
        if (right != null) {
            end = right;
            map.remove(value + 1);
        }
        map.put(start, end);
    }

    // Lists the intervals in order
    int[][] getIntervals() {
        int[][] out = new int[map.size()][];
        int k = 0;
        for (Map.Entry<Integer, Integer> e : map.entrySet()) out[k++] = new int[]{e.getKey(), e.getValue()};
        return out;
    }
}
```

| Approach | Time | Space |
|---|---|---|
| TreeMap of intervals | O(log n) add, O(n) list | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>What does floorEntry give?</summary>

The interval starting at or before the value.

</details>


<details><summary>When does a value merge two intervals?</summary>

Left ends at v − 1 and right starts at v + 1.

</details>


## Connected
- [Summary Ranges](Summary%20Ranges.md)
- [My Calendar I](../Rooms%20Events%20and%20Calendars/My%20Calendar%20I.md)
