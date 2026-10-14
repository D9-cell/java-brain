---
topic: Two Pointers In Place and Scans
pattern: [Segments between forces]
source: LeetCode 838
difficulty: Medium
companies: [Google]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Push Dominoes

> [!TIP]
> **🧠 Memory hook**
> Look only at **pairs of pushed dominoes**. Same letters fill the gap; **R…L** meets in the middle; **L…R** leaves the gap standing.
> **Mantra: L…L / R…R → fill · R…L → close from both sides · L…R → stay**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=10) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
A row of dominoes is given as a string of L, R and . (standing). Return the final state after all forces settle.

## Key insight
Adding a virtual L on the left and R on the right means every gap has a pair of pushes around it.

## Approach: Two pointers over segments
```java
// Resolves each gap between two pushed dominoes by the pair of pushes around it
String pushDominoes(String dominoes) {
    char[] d = ("L" + dominoes + "R").toCharArray();
    int prev = 0;
    for (int i = 1; i < d.length; i++) {
        if (d[i] == '.') continue;
        if (d[prev] == d[i]) {
            for (int k = prev + 1; k < i; k++) d[k] = d[i];
        } else if (d[prev] == 'R' && d[i] == 'L') {
            for (int lo = prev + 1, hi = i - 1; lo < hi; lo++, hi--) {
                d[lo] = 'R';
                d[hi] = 'L';
            }
        }
        prev = i;
    }
    return new String(d, 1, d.length - 2);
}
```

| Approach | Time | Space |
|---|---|---|
| Two pointers over segments | O(n) | O(n) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>What happens in the exact middle of R…L?</summary>

It stays standing (odd gap).

</details>


<details><summary>Why the sentinels?</summary>

Edges behave like L on the left and R on the right.

</details>


## Connected
- [Partition Labels](Partition%20Labels.md)
