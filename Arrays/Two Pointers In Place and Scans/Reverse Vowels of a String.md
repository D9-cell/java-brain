---
topic: Two Pointers In Place and Scans
pattern: [Squeeze the ends]
source: LeetCode 345
difficulty: Easy
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Reverse Vowels of a String

> [!TIP]
> **🧠 Memory hook**
> Both pointers skip consonants; when **both sit on vowels**, swap and step in.
> **Mantra: skip non-vowels · swap vowels · i++, j--**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=6) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
Reverse only the vowels (a, e, i, o, u in either case) of s.

## Key insight
It is reversal with a filter: the non-vowels never move.

## Approach: Two pointers
```java
// Swaps vowels from both ends inward
String reverseVowels(String s) {
    char[] c = s.toCharArray();
    int i = 0, j = c.length - 1;
    while (i < j) {
        if (!isVowel(c[i])) i++;
        else if (!isVowel(c[j])) j--;
        else {
            char t = c[i];
            c[i++] = c[j];
            c[j--] = t;
        }
    }
    return new String(c);
}

// Checks for a vowel in either case
boolean isVowel(char ch) {
    return "aeiouAEIOU".indexOf(ch) >= 0;
}
```

| Approach | Time | Space |
|---|---|---|
| Two pointers | O(n) | O(n) char array |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why a char array?</summary>

Java strings are immutable.

</details>


<details><summary>Upper case?</summary>

Included in the vowel set.

</details>


## Connected
- [Sort Array By Parity](Sort%20Array%20By%20Parity.md)
