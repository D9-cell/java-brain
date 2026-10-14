---
topic: Two Pointer Windows
pattern: [Grow every start]
source: LeetCode 3719
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Longest Balanced Subarray I

> [!TIP]
> **🧠 Memory hook**
> No pointer rule fits (adding numbers can fix or break balance), so **grow every start** and keep two sets of distinct evens and odds.
> **Mantra: for i: for j: add to even or odd set · sizes equal → best**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointer%20Windows/Two%20Pointer%20Windows%20Animations.html#p=4) · **Pattern hub:** [Two Pointer Windows - Pattern Map](Two%20Pointer%20Windows%20-%20Pattern%20Map.md)

## Problem
A subarray is balanced when its number of distinct even values equals its number of distinct odd values. Return the longest balanced subarray length.

## Key insight
n ≤ 1500 makes O(n²) with O(1) set updates fine. Part II needs a segment tree over prefix balances.

## Approach: Try every start
```java
// Grows every start and compares distinct even and odd counts
int longestBalanced(int[] nums) {
    int best = 0;
    for (int i = 0; i < nums.length; i++) {
        Set<Integer> even = new HashSet<>(), odd = new HashSet<>();
        for (int j = i; j < nums.length; j++) {
            if (nums[j] % 2 == 0) even.add(nums[j]);
            else odd.add(nums[j]);
            if (even.size() == odd.size()) best = Math.max(best, j - i + 1);
        }
    }
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Try every start | O(n²) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why no sliding window?</summary>

Balance is not monotone as the window grows.

</details>


<details><summary>Faster idea?</summary>

Segment tree on +1/−1 at first occurrences ([Longest Balanced Subarray II](../../Segment%20Tree/Longest%20Balanced%20Subarray%20II.md)).

</details>


## Connected
- [Longest Balanced Subarray II](../../Segment%20Tree/Longest%20Balanced%20Subarray%20II.md)
- [Longest Balanced Substring I](Longest%20Balanced%20Substring%20I.md)
