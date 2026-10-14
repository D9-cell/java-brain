---
topic: Two Pointer Windows
pattern: [Unique window]
source: LeetCode 3
difficulty: Medium
companies: [Amazon, Google, Microsoft]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Longest Substring Without Repeating Characters

> [!TIP]
> **🧠 Memory hook**
> Grow j. If s[j] is already inside, **drop from the left until it is gone**. Or jump i straight past its last copy.
> **Mantra: repeat → move i past it · best = j − i + 1**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointer%20Windows/Two%20Pointer%20Windows%20Animations.html#p=0) · **Pattern hub:** [Two Pointer Windows - Pattern Map](Two%20Pointer%20Windows%20-%20Pattern%20Map.md)

## Problem
Return the length of the longest substring of s without repeating characters.

## Key insight
Each pointer only moves forward, so the set version is O(n) even with its inner loop.

## Approach 1: Set window
```java
// Shrinks the window from the left until the new character is unique
int lengthOfLongestSubstring(String s) {
    Set<Character> window = new HashSet<>();
    int i = 0, best = 0;
    for (int j = 0; j < s.length(); j++) {
        while (window.contains(s.charAt(j))) window.remove(s.charAt(i++));
        window.add(s.charAt(j));
        best = Math.max(best, j - i + 1);
    }
    return best;
}
```

## Approach 2: Last-index jump
Store where each character was last seen; i jumps to one past it, but never backwards.

```java
// Jumps the left edge past the previous copy using last seen indices
int lengthOfLongestSubstringJump(String s) {
    int[] last = new int[128];
    Arrays.fill(last, -1);
    int i = 0, best = 0;
    for (int j = 0; j < s.length(); j++) {
        i = Math.max(i, last[s.charAt(j)] + 1);
        last[s.charAt(j)] = j;
        best = Math.max(best, j - i + 1);
    }
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Set window | O(n) | O(charset) |
| Last-index jump | O(n) | O(128) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why max(i, last + 1)?</summary>

The old copy may be left of the window already.

</details>


<details><summary>Set or array?</summary>

An int[128] is faster for ASCII.

</details>


## Connected
- [Maximum Erasure Value](Maximum%20Erasure%20Value.md)
- [Longest K unique characters substring](../../Sliding%20Window/Longest%20K%20unique%20characters%20substring.md)
