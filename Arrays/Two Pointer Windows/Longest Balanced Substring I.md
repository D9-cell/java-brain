---
topic: Two Pointer Windows
pattern: [Grow every start, Counting]
source: LeetCode 3713
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Longest Balanced Substring I

> [!TIP]
> **🧠 Memory hook**
> A window is balanced when every letter in it appears equally often, i.e. **maxFreq × distinct == length**.
> **Mantra: for i: for j: freq++ · maxFreq · distinct · check product**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointer%20Windows/Two%20Pointer%20Windows%20Animations.html#p=5) · **Pattern hub:** [Two Pointer Windows - Pattern Map](Two%20Pointer%20Windows%20-%20Pattern%20Map.md)

## Problem
A substring is balanced when all distinct characters in it occur the same number of times. Return the longest balanced substring length.

## Key insight
The frequencies add up to the length and none is above maxFreq, so the product test means all are equal, in O(1) instead of scanning 26 counts.

## Approach: Try every start
```java
// Grows every start; a window is balanced when maxFreq times distinct equals its length
int longestBalanced(String s) {
    int best = 0;
    for (int i = 0; i < s.length(); i++) {
        int[] freq = new int[26];
        int distinct = 0, maxFreq = 0;
        for (int j = i; j < s.length(); j++) {
            int c = s.charAt(j) - 'a';
            if (freq[c]++ == 0) distinct++;
            maxFreq = Math.max(maxFreq, freq[c]);
            if (maxFreq * distinct == j - i + 1) best = Math.max(best, j - i + 1);
        }
    }
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Try every start | O(n²) | O(26) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why does the product test work?</summary>

Sum of freqs = length ≤ maxFreq · distinct, equal only if all are maxFreq.

</details>


<details><summary>Part II?</summary>

Only a, b, c: prefix differences in a map ([Longest Balanced Substring II](../../HashMap/Longest%20Balanced%20Substring%20II.md)).

</details>


## Connected
- [Longest Balanced Substring II](../../HashMap/Longest%20Balanced%20Substring%20II.md)
- [Longest Balanced Subarray I](Longest%20Balanced%20Subarray%20I.md)
