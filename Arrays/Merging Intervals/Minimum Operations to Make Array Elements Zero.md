---
topic: Merging Intervals
pattern: [Value bands, Counting]
source: LeetCode 3495
difficulty: Hard
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Minimum Operations to Make Array Elements Zero

> [!TIP]
> **🧠 Memory hook**
> A number in **[4^(s−1), 4^s − 1] needs s divisions by 4**. Sum steps over the bands inside [l, r]; one operation does two steps → **⌈total / 2⌉**.
> **Mantra: bands 1–3, 4–15, 16–63 … · steps × count · (sum + 1) / 2**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Merging%20Intervals/Merging%20Intervals%20Animations.html#p=10) · **Pattern hub:** [Merging Intervals - Pattern Map](Merging%20Intervals%20-%20Pattern%20Map.md)

## Problem
For each query [l, r], the array is l..r. One operation picks two elements and replaces each with floor(x / 4). Return the sum over queries of the minimum operations to make all zero.

## Key insight
Pairing the two numbers with the most remaining steps always works, so only the total number of steps matters (ceil of half).

## Approach: Power-of-four bands
```java
// Sums the operations of every query range
long minOperations(int[][] queries) {
    long total = 0;
    for (int[] q : queries) total += (steps(q[0], q[1]) + 1) / 2;
    return total;
}

// Adds, for each power-of-four band [4^(s-1), 4^s - 1], s steps per number inside [l, r]
long steps(long l, long r) {
    long sum = 0;
    for (long lo = 1, s = 1; lo <= r; lo *= 4, s++) {
        long hi = lo * 4 - 1;
        long a = Math.max(lo, l), b = Math.min(hi, r);
        if (a <= b) sum += (b - a + 1) * s;
    }
    return sum;
}
```

| Approach | Time | Space |
|---|---|---|
| Power-of-four bands | O(q log r) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why ceil(total / 2)?</summary>

Each operation removes one step from two numbers.

</details>


<details><summary>How many bands?</summary>

About log₄(10⁹) ≈ 15.

</details>


## Connected
- [Count Days Without Meetings](Count%20Days%20Without%20Meetings.md)
