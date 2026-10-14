---
topic: Two Pointers on Sorted Arrays
pattern: [Two arrays, Greedy matching]
source: LeetCode 2410
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Maximum Matching of Players With Trainers

> [!TIP]
> **🧠 Memory hook**
> Sort both. Give each player the **weakest trainer that is strong enough**; a trainer too weak is skipped forever.
> **Mantra: fits → i++ · j++ always**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=12) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
A player matches a trainer with capacity ≥ ability; each is used once. Return the maximum number of matches.

## Key insight
A trainer too weak for player i is too weak for every stronger player after i.

## Approach: Sort + two pointers
```java
// Matches each player with the weakest trainer that can handle them
int matchPlayersAndTrainers(int[] players, int[] trainers) {
    Arrays.sort(players);
    Arrays.sort(trainers);
    int i = 0, j = 0;
    while (i < players.length && j < trainers.length) {
        if (players[i] <= trainers[j]) i++;
        j++;
    }
    return i;
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + two pointers | O(n log n + m log m) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why the weakest strong-enough trainer?</summary>

Stronger trainers stay free for stronger players.

</details>


<details><summary>Same idea?</summary>

Assign Cookies.

</details>


## Connected
- [Sorting and Matching - Pattern Map](../../Greedy/Sorting%20and%20Matching/Sorting%20and%20Matching%20-%20Pattern%20Map.md)
