---
topic: Two Pointer Windows
type: pattern-map
tags: [java-brain, pattern-map]
---
# Two Pointer Windows: Pattern Map

> [!TIP]
> **🧠 One picture to keep**
> Both pointers move **the same way**. j grows the window; i shrinks it **only until the rule holds again**.
> 1. **Unique window**: shrink while the new item repeats (Longest Substring Without Repeating, Maximum Erasure Value).
> 2. **Budget window**: at most k bad items inside (Max Consecutive Ones III).
> 3. **Sort, then a value window**: max − min or max / min is bounded (K Scores, Maximum Beauty, Minimum Removals to Balance, Make Array Continuous).
> 4. **No monotone rule → grow every start**: O(n²) with running counts (Longest Balanced Subarray I, Longest Balanced Substring I).

**All animations:** [▶ Two Pointer Windows Animations](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointer%20Windows/Two%20Pointer%20Windows%20Animations.html) · ⬆ [00 Brain Map](../../00%20Brain%20Map.md)

## Java toolkit
| Need | Java |
|---|---|
| Window set | `Set<Character> window = new HashSet<>()` |
| Last index per char | `int[] last = new int[128]; Arrays.fill(last, -1)` |
| Window length | `j - i + 1` |
| Sorted distinct values | `Arrays.stream(nums).sorted().distinct().toArray()` |
| Ratio without overflow | `(long) k * nums[i] < nums[j]` |

## Patterns in this folder
```mermaid
graph LR
  W((Same-direction window)) --> U[Unique items<br/>Longest Substring, Maximum Erasure Value]
  W --> B[Budget of k<br/>Max Consecutive Ones III]
  W --> S[Sort then value window<br/>K Scores, Maximum Beauty, Balance Array, Array Continuous]
  W --> G[Grow every start<br/>Longest Balanced Subarray I, Substring I]
```

| # | Problem | Pattern | Mantra | Level |
|---|---|---|---|---|
| 1 | [Longest Substring Without Repeating Characters](Longest%20Substring%20Without%20Repeating%20Characters.md) | Unique window | repeat → move i past it · best = j − i + 1 | Medium |
| 2 | [Max Consecutive Ones III](Max%20Consecutive%20Ones%20III.md) | Budget window | zero in → zeros++ · zeros > k → shrink | Medium |
| 3 | [Maximum Erasure Value](Maximum%20Erasure%20Value.md) | Unique window, Running sum | repeat → remove from left (sum −=) · add (sum +=) · best = max | Medium |
| 4 | [Minimum Difference Between Highest and Lowest of K Scores](Minimum%20Difference%20Between%20Highest%20and%20Lowest%20of%20K%20Scores.md) | Sort then value window | sort · min over i of nums[i + k − 1] − nums[i] | Easy |
| 5 | [Longest Balanced Subarray I](Longest%20Balanced%20Subarray%20I.md) | Grow every start | for i: for j: add to even or odd set · sizes equal → best | Medium |
| 6 | [Longest Balanced Substring I](Longest%20Balanced%20Substring%20I.md) | Grow every start, Counting | for i: for j: freq++ · maxFreq · distinct · check product | Medium |
| 7 | [Minimum Number of Operations to Make Array Continuous](Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Continuous.md) | Sort then value window | dedupe + sort · j until u[j] > u[i] + n − 1 · keep = j − i | Hard |
| 8 | [Maximum Beauty of an Array After Applying Operation](Maximum%20Beauty%20of%20an%20Array%20After%20Applying%20Operation.md) | Sort then value window, Intervals | sort · shrink while nums[j] − nums[i] > 2k · best = j − i + 1 | Medium |
| 9 | [Minimum Removals to Balance Array](Minimum%20Removals%20to%20Balance%20Array.md) | Sort then value window | sort · shrink while k · nums[i] < nums[j] · removals = n − keep | Medium |

## Suggested learning order
1. [Longest Substring Without Repeating Characters](Longest%20Substring%20Without%20Repeating%20Characters.md) ⭐, [Max Consecutive Ones III](Max%20Consecutive%20Ones%20III.md) ⭐, [Minimum Difference Between Highest and Lowest of K Scores](Minimum%20Difference%20Between%20Highest%20and%20Lowest%20of%20K%20Scores.md)
2. [Maximum Erasure Value](Maximum%20Erasure%20Value.md), [Maximum Beauty of an Array After Applying Operation](Maximum%20Beauty%20of%20an%20Array%20After%20Applying%20Operation.md), [Minimum Removals to Balance Array](Minimum%20Removals%20to%20Balance%20Array.md)
3. [Minimum Number of Operations to Make Array Continuous](Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Continuous.md), [Longest Balanced Subarray I](Longest%20Balanced%20Subarray%20I.md), [Longest Balanced Substring I](Longest%20Balanced%20Substring%20I.md)

## Connections to other folders
- [Sliding Window - Pattern Map](../../Sliding%20Window/Sliding%20Window%20-%20Pattern%20Map.md) for many more window problems
- [Longest Balanced Subarray II](../../Segment%20Tree/Longest%20Balanced%20Subarray%20II.md) and [Longest Balanced Substring II](../../HashMap/Longest%20Balanced%20Substring%20II.md) for the faster follow-ups
- [Two Pointers on Sorted Arrays - Pattern Map](../Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md) for pointers from both ends
