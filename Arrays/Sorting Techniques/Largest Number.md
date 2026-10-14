---
topic: Sorting Techniques
pattern: [Custom order]
source: LeetCode 179
difficulty: Medium
companies: [Amazon, Microsoft]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Largest Number

> [!TIP]
> **🧠 Memory hook**
> Sort strings so **a comes first when a + b > b + a**. Then join; if the first is "0", the answer is "0".
> **Mantra: compare (b + a) to (a + b) · join · all zeros → "0"**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html#p=3) · **Pattern hub:** [Sorting Techniques - Pattern Map](Sorting%20Techniques%20-%20Pattern%20Map.md)

## Problem
Arrange non-negative integers to form the largest number and return it as a string.

## Key insight
The pairwise rule is transitive, so it is a valid sort order. Comparing plain strings fails: "3" vs "30" needs "330" > "303".

## Approach: Custom comparator
```java
// Orders numbers so that a goes before b when a + b beats b + a as strings
String largestNumber(int[] nums) {
    String[] s = new String[nums.length];
    for (int i = 0; i < nums.length; i++) s[i] = String.valueOf(nums[i]);
    Arrays.sort(s, (a, b) -> (b + a).compareTo(a + b));
    if (s[0].equals("0")) return "0";
    return String.join("", s);
}
```

| Approach | Time | Space |
|---|---|---|
| Custom comparator | O(n log n · d) | O(n · d) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why not plain string order?</summary>

"30" sorts after "3" but 303 < 330.

</details>


<details><summary>Leading zeros?</summary>

If the largest piece is "0", everything is 0.

</details>


## Connected
- [Sorting and Matching - Pattern Map](../../Greedy/Sorting%20and%20Matching/Sorting%20and%20Matching%20-%20Pattern%20Map.md)
