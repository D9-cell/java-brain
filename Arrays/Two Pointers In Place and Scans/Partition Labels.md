---
topic: Two Pointers In Place and Scans
pattern: [Furthest reach]
source: LeetCode 763
difficulty: Medium
companies: [Amazon]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Partition Labels

> [!TIP]
> **🧠 Memory hook**
> Record each letter's **last index**. Scan, stretching end to the furthest last index; when **i reaches end**, cut.
> **Mantra: end = max(end, last[c]) · i == end → cut**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=14) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
Split s into as many parts as possible so each letter appears in at most one part. Return the part sizes.

## Key insight
A part must reach the last copy of every letter inside it; cutting as soon as that is true gives the most parts.

## Approach: Last index + furthest reach
```java
// Cuts a part when the scan reaches the furthest last occurrence seen so far
List<Integer> partitionLabels(String s) {
    int[] last = new int[26];
    for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;
    List<Integer> sizes = new ArrayList<>();
    int start = 0, end = 0;
    for (int i = 0; i < s.length(); i++) {
        end = Math.max(end, last[s.charAt(i) - 'a']);
        if (i == end) {
            sizes.add(end - start + 1);
            start = i + 1;
        }
    }
    return sizes;
}
```

| Approach | Time | Space |
|---|---|---|
| Last index + furthest reach | O(n) | O(26) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why is cutting early optimal?</summary>

Any valid cut is a place where i == end.

</details>


<details><summary>Interval view?</summary>

Merge each letter's [first, last] interval.

</details>


## Connected
- [Count the Number of Good Partitions](Count%20the%20Number%20of%20Good%20Partitions.md)
- [Merge Intervals](../Merging%20Intervals/Merge%20Intervals.md)
