---
topic: Merging Intervals
pattern: [Runs as intervals]
source: LeetCode 228
difficulty: Easy
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Summary Ranges

> [!TIP]
> **🧠 Memory hook**
> Remember the run start, **walk while the next number is +1**, then write "a" or "a->b".
> **Mantra: start = nums[i] · while next == cur + 1 · write**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Merging%20Intervals/Merging%20Intervals%20Animations.html#p=6) · **Pattern hub:** [Merging Intervals - Pattern Map](Merging%20Intervals%20-%20Pattern%20Map.md)

## Problem
nums is sorted and unique. Return the smallest list of ranges that covers all numbers exactly.

## Key insight
Each run of consecutive numbers is one interval.

## Approach: Walk the runs
```java
// Extends each run of consecutive numbers and writes it as a range
List<String> summaryRanges(int[] nums) {
    List<String> result = new ArrayList<>();
    for (int i = 0; i < nums.length; i++) {
        int start = nums[i];
        while (i + 1 < nums.length && nums[i + 1] == nums[i] + 1) i++;
        result.add(start == nums[i] ? String.valueOf(start) : start + "->" + nums[i]);
    }
    return result;
}
```

| Approach | Time | Space |
|---|---|---|
| Walk the runs | O(n) | O(1) extra |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Can nums[i] + 1 overflow?</summary>

Only for Integer.MAX_VALUE, which is the last element, so the loop never compares it.

</details>


<details><summary>Single value?</summary>

Write just "a".

</details>


## Connected
- [Data Stream as Disjoint Intervals](Data%20Stream%20as%20Disjoint%20Intervals.md)
