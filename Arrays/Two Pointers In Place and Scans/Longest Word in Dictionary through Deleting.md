---
topic: Two Pointers In Place and Scans
pattern: [Subsequence check]
source: LeetCode 524
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Longest Word in Dictionary through Deleting

> [!TIP]
> **🧠 Memory hook**
> For each word, a **subsequence check with two pointers**: the word pointer moves only on a match.
> **Mantra: skip words that cannot win · isSubsequence · keep longest, then smallest**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html#p=8) · **Pattern hub:** [Two Pointers In Place and Scans - Pattern Map](Two%20Pointers%20In%20Place%20and%20Scans%20-%20Pattern%20Map.md)

## Problem
Return the longest word in dictionary that can be formed by deleting letters of s; ties go to the lexicographically smallest. Return "" if none.

## Key insight
Checking length and order first skips the O(|s|) check for words that could not beat the current best.

## Approach: Two-pointer subsequence check
```java
// Returns the longest (then smallest) word that is a subsequence of s
String findLongestWord(String s, List<String> dictionary) {
    String best = "";
    for (String w : dictionary) {
        if (w.length() < best.length() || (w.length() == best.length() && w.compareTo(best) >= 0)) continue;
        if (isSubsequence(w, s)) best = w;
    }
    return best;
}

// Checks whether w appears in s in order
boolean isSubsequence(String w, String s) {
    int i = 0;
    for (int j = 0; j < s.length() && i < w.length(); j++)
        if (w.charAt(i) == s.charAt(j)) i++;
    return i == w.length();
}
```

| Approach | Time | Space |
|---|---|---|
| Two-pointer subsequence check | O(d · |s|) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Tie rule?</summary>

Same length → smaller compareTo wins.

</details>


<details><summary>Faster check for many words?</summary>

Next-position table for s: O(|w|) per word.

</details>


## Connected
- [Is Subsequence](../../Strings/Subsequences%20Stacks%20and%20Greedy/Is%20Subsequence.md)
