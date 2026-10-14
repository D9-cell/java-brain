---
topic: Two Pointers on Sorted Arrays
pattern: [Fix one + two pointers, Counting]
source: LeetCode 923
difficulty: Medium
review_stage: 0
next_review: 2026-10-15
tags: [java-brain, arrays]
---
# 3Sum With Multiplicity

> [!TIP]
> **🧠 Memory hook**
> Count **index** triples, so equal values multiply: a hit with equal ends adds **C(m, 2)**, a hit with different ends adds **left run × right run**.
> **Mantra: equal ends → m(m−1)/2 · else runs multiply**

**Animation:** [▶ Open in browser](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html#p=4) · **Pattern hub:** [Two Pointers on Sorted Arrays - Pattern Map](Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md)

## Problem
Count index triples i < j < k with arr[i] + arr[j] + arr[k] == target, modulo 10⁹ + 7. Values are between 0 and 100.

## Key insight
After sorting, index order no longer matters for the count, because every multiset of positions is counted exactly once.

## Approach 1: Sort + two pointers
```java
// Counts index triples summing to target with sort and two pointers
int threeSumMulti(int[] arr, int target) {
    Arrays.sort(arr);
    long count = 0;
    for (int k = 0; k < arr.length - 2; k++) {
        int i = k + 1, j = arr.length - 1;
        while (i < j) {
            int sum = arr[k] + arr[i] + arr[j];
            if (sum < target) i++;
            else if (sum > target) j--;
            else if (arr[i] == arr[j]) {
                int m = j - i + 1;
                count += (long) m * (m - 1) / 2;
                break;
            } else {
                int left = 1, right = 1;
                while (i + 1 < j && arr[i] == arr[i + 1]) { left++; i++; }
                while (j - 1 > i && arr[j] == arr[j - 1]) { right++; j--; }
                count += (long) left * right;
                i++;
                j--;
            }
        }
    }
    return (int) (count % MOD);
}
```

## Approach 2: Value counts
Values are small, so loop over value triples a ≤ b ≤ c and use combinations of the counts.

```java
// Counts index triples using value counts since values are at most 100
int threeSumMultiCount(int[] arr, int target) {
    long[] c = new long[101];
    for (int x : arr) c[x]++;
    long count = 0;
    for (int a = 0; a <= 100; a++)
        for (int b = a; b <= 100; b++) {
            int d = target - a - b;
            if (d < b || d > 100) continue;
            if (a == b && b == d) count += c[a] * (c[a] - 1) * (c[a] - 2) / 6;
            else if (a == b) count += c[a] * (c[a] - 1) / 2 * c[d];
            else if (b == d) count += c[a] * c[b] * (c[b] - 1) / 2;
            else count += c[a] * c[b] * c[d];
        }
    return (int) (count % MOD);
}
```

| Approach | Time | Space |
|---|---|---|
| Sort + two pointers | O(n²) | O(1) |
| Value counts | O(n + 101²) | O(101) |

> [!WARNING]
> **Java gotcha**
> Checked against a brute-force version on random inputs when it was written.

## Recall before you reveal
<details><summary>Why C(m, 2) when arr[i] == arr[j]?</summary>

Every pair inside the equal block works.

</details>


<details><summary>Combination for three equal values?</summary>

c(c−1)(c−2)/6.

</details>


## Connected
- [3Sum](3Sum.md)
