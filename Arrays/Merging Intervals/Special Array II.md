---
topic: Merging Intervals
pattern: [Runs as intervals, Prefix sums]
source: LeetCode 3152
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Special Array II

> [!TIP]
> **🧠 Memory hook**
> Mark each **bad joint** (neighbours with the same parity). A query is special when it contains **no bad joint**.
> **Mantra: bad[i] = bad[i − 1] + same parity · bad[r] == bad[l]**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Merging%20Intervals/Merging%20Intervals%20Animations.html#p=9) · **Pattern hub:** [Merging Intervals - Pattern Map](Merging%20Intervals%20-%20Pattern%20Map.md)

## Problem
A subarray is special when every pair of adjacent elements has different parity. For each query [from, to], say whether nums[from..to] is special.

## Key insight
Alternating runs are intervals; a query is special exactly when it fits inside one run.

## Approach 1: Prefix count of bad joints
```java
// Counts same-parity neighbours with a prefix sum and checks each query range
boolean[] isArraySpecial(int[] nums, int[][] queries) {
    int n = nums.length;
    int[] bad = new int[n];
    for (int i = 1; i < n; i++) bad[i] = bad[i - 1] + (nums[i] % 2 == nums[i - 1] % 2 ? 1 : 0);
    boolean[] result = new boolean[queries.length];
    for (int q = 0; q < queries.length; q++) result[q] = bad[queries[q][1]] == bad[queries[q][0]];
    return result;
}
```

## Approach 2: Run reach
reach[i] is the last index of the alternating run that starts at i.

```java
// Stores how far the alternating run from each index reaches
boolean[] isArraySpecialReach(int[] nums, int[][] queries) {
    int n = nums.length;
    int[] reach = new int[n];
    reach[n - 1] = n - 1;
    for (int i = n - 2; i >= 0; i--) reach[i] = nums[i] % 2 != nums[i + 1] % 2 ? reach[i + 1] : i;
    boolean[] result = new boolean[queries.length];
    for (int q = 0; q < queries.length; q++) result[q] = reach[queries[q][0]] >= queries[q][1];
    return result;
}
```

| Approach | Time | Space |
|---|---|---|
| Prefix count of bad joints | O(n + q) | O(n) |
| Run reach | O(n + q) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why compare bad[r] with bad[l], not bad[l − 1]?</summary>

Joint l sits between l − 1 and l, outside the query.

</details>


<details><summary>Run view?</summary>

Query fits when reach[from] ≥ to.

</details>


## Connected
- [Count Alternating Subarrays](../Two%20Pointers%20In%20Place%20and%20Scans/Count%20Alternating%20Subarrays.md)
