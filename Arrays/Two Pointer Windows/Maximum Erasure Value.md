---
topic: Two Pointer Windows
pattern: [Unique window, Running sum]
source: LeetCode 1695
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# Maximum Erasure Value

> [!TIP]
> **🧠 Memory hook**
> Longest Substring Without Repeating, but score the window by **its sum**.
> **Mantra: repeat → remove from left (sum −=) · add (sum +=) · best = max**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointer%20Windows/Two%20Pointer%20Windows%20Animations.html#p=2) · **Pattern hub:** [Two Pointer Windows - Pattern Map](Two%20Pointer%20Windows%20-%20Pattern%20Map.md)

## Problem
Erase one subarray with distinct elements; its score is its sum. Return the maximum score.

## Key insight
All values are positive, so the sum only grows as the window grows.

## Approach: Unique window + sum
```java
// Returns the best sum of a window with distinct values
int maximumUniqueSubarray(int[] nums) {
    boolean[] in = new boolean[10001];
    int i = 0, sum = 0, best = 0;
    for (int j = 0; j < nums.length; j++) {
        while (in[nums[j]]) {
            in[nums[i]] = false;
            sum -= nums[i++];
        }
        in[nums[j]] = true;
        sum += nums[j];
        best = Math.max(best, sum);
    }
    return best;
}
```

| Approach | Time | Space |
|---|---|---|
| Unique window + sum | O(n) | O(maxValue) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why a boolean array?</summary>

Values are at most 10⁴.

</details>


<details><summary>Prefix-sum version?</summary>

Window sum = prefix[j + 1] − prefix[i].

</details>


## Connected
- [Longest Substring Without Repeating Characters](Longest%20Substring%20Without%20Repeating%20Characters.md)
- [Maximum Sum of Distinct Subarrays With Length K](../../Sliding%20Window/Maximum%20Sum%20of%20Distinct%20Subarrays%20With%20Length%20K.md)
