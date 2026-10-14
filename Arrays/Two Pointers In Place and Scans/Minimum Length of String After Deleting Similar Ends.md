---
topic: Two Pointers In Place and Scans
pattern: [Squeeze the ends]
source: LeetCode 1750
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Minimum Length of String After Deleting Similar Ends

> [!TIP]
> **🧠 Memory hook**
> While both ends show **the same letter**, eat the whole run of that letter from each side.
> **Mantra: ends equal → strip runs of ch · stop when they differ**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=7) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
Repeatedly delete a non-empty prefix and suffix made of the same single character (prefix and suffix must not overlap). Return the minimum length left.

## Key insight
Eating the whole run is always best; a shorter cut only leaves the same letter at an end for the next round.

## Approach: Two pointers
```java
// Strips equal-character runs from both ends while the ends match
int minimumLength(String s) {
    int i = 0, j = s.length() - 1;
    while (i < j && s.charAt(i) == s.charAt(j)) {
        char ch = s.charAt(i);
        while (i <= j && s.charAt(i) == ch) i++;
        while (j >= i && s.charAt(j) == ch) j--;
    }
    return j - i + 1;
}
```

| Approach | Time | Space |
|---|---|---|
| Two pointers | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why i <= j in the inner loops?</summary>

A middle run can be fully eaten, leaving 0.

</details>


<details><summary>Answer for "aabaa"?</summary>

1 ("b").

</details>


## Connected
- [Reverse Vowels of a String](Reverse%20Vowels%20of%20a%20String.md)
