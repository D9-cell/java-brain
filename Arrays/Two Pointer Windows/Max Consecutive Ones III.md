---
topic: Two Pointer Windows
pattern: [Budget window]
source: LeetCode 1004
difficulty: Medium
companies: [Meta]
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Max Consecutive Ones III

> [!TIP]
> **🧠 Memory hook**
> The window may hold **at most k zeros**. Too many → move i until one zero leaves.
> **Mantra: zero in → zeros++ · zeros > k → shrink**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointer%20Windows/Two%20Pointer%20Windows%20Animations.html#p=1) · **Pattern hub:** [Two Pointer Windows - Pattern Map](Two%20Pointer%20Windows%20-%20Pattern%20Map.md)

## Problem
nums is binary. Return the longest run of 1s possible after flipping at most k zeros.

## Key insight
Flipping k zeros means finding the longest window with at most k zeros.

## Approach 1: Shrinking window
```java
// Keeps at most k zeros in the window and returns the widest window
int longestOnes(int[] nums, int k) {
    int i = 0, zeros = 0, best = 0;
    for (int j = 0; j < nums.length; j++) {
        if (nums[j] == 0) zeros++;
        while (zeros > k) if (nums[i++] == 0) zeros--;
        best = Math.max(best, j - i + 1);
    }
    return best;
}
```

## Approach 2: Window that never shrinks
Once a size is reached the window only slides; its final size is the best seen.

```java
// Slides a window that never shrinks, so its final size is the answer
int longestOnesNoShrink(int[] nums, int k) {
    int i = 0, j = 0;
    for (; j < nums.length; j++) {
        if (nums[j] == 0) k--;
        if (k < 0 && nums[i++] == 0) k++;
    }
    return j - i;
}
```

| Approach | Time | Space |
|---|---|---|
| Shrinking window | O(n) | O(1) |
| Window that never shrinks | O(n) | O(1) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why may the window stay invalid in the no-shrink version?</summary>

It never gets smaller, so its size remembers the best.

</details>


<details><summary>Same as?</summary>

Longest Subarray of 1s After Deleting One Element with k = 1.

</details>


## Connected
- [Longest Subarray of 1's After Deleting One Element](../../Sliding%20Window/Longest%20Subarray%20of%201%27s%20After%20Deleting%20One%20Element.md)
- [Maximize the Confusion of an Exam](../../Sliding%20Window/Maximize%20the%20Confusion%20of%20an%20Exam.md)
