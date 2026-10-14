---
topic: Two Pointers on Sorted Arrays
pattern: [Smallest with largest, Counting]
source: LeetCode 2491
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Divide Players Into Teams of Equal Skill

> [!TIP]
> **🧠 Memory hook**
> Equal team sums force **smallest + largest**. Every end pair must hit the same target, or the answer is −1.
> **Mantra: target = min + max · each end pair must match · sum products**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=11) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
Split players into teams of two with equal total skill. Return the sum of skill products (chemistry) or -1.

## Key insight
The target is total / (n / 2). With counts, each skill s needs a partner target − s.

## Approach 1: Sort + pair ends
```java
// Pairs sorted ends and returns the sum of chemistry, or -1 if sums differ
long dividePlayers(int[] skill) {
    Arrays.sort(skill);
    int target = skill[0] + skill[skill.length - 1];
    long chemistry = 0;
    for (int i = 0, j = skill.length - 1; i < j; i++, j--) {
        if (skill[i] + skill[j] != target) return -1;
        chemistry += (long) skill[i] * skill[j];
    }
    return chemistry;
}
```

## Approach 2: Skill counts
```java
// Same pairing with skill counts instead of sorting
long dividePlayersCount(int[] skill) {
    int n = skill.length, total = 0;
    int[] freq = new int[1001];
    for (int s : skill) { total += s; freq[s]++; }
    if (total % (n / 2) != 0) return -1;
    int target = total / (n / 2);
    long chemistry = 0;
    for (int s : skill) {
        if (freq[s] == 0) continue;
        int partner = target - s;
        if (partner < 0 || partner > 1000 || freq[partner] == 0 || (partner == s && freq[s] < 2)) return -1;
        freq[s]--;
        freq[partner]--;
        chemistry += (long) s * partner;
    }
    return chemistry;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + pair ends | O(n log n) | O(1) |
| Skill counts | O(n) | O(1001) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why must min pair with max?</summary>

min needs the biggest partner to reach the target.

</details>


<details><summary>Overflow?</summary>

Products summed over 10⁵ teams need long.

</details>


## Connected
- [Minimize Maximum Pair Sum in Array](Minimize%20Maximum%20Pair%20Sum%20in%20Array.md)
