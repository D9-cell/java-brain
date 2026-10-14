---
topic: Two Pointers In Place and Scans
type: pattern-map
tags: [java-brain, pattern-map]
---
# Two Pointers In Place and Scans: Pattern Map

> [!TIP]
> **🧠 One picture to keep**
> One pointer **reads**, another **writes** or guards a boundary; or two pointers squeeze in from both ends. Every element is touched a constant number of times.
> 1. **Read and write**: keep what passes a test (Remove Duplicates I and II, Rearrange by Sign, Partition by Pivot).
> 2. **Partition by swapping**: regions grow from the ends (Sort Colors, Sort Array By Parity, Reverse Vowels).
> 3. **Squeeze the ends**: Similar Ends, Two Furthest Houses, Longest Word through Deleting.
> 4. **Runs and segments**: walk a run to its end, then jump (Longest Mountain, Push Dominoes, Count Alternating Subarrays).
> 5. **Furthest reach**: a part ends where the furthest last occurrence ends (Partition Labels, Good Partitions).
> 6. **Sorted prefix and suffix**: Shortest Unsorted Subarray, Shortest Subarray to Remove.

**All animations:** [▶ Two Pointers In Place and Scans Animations](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20In%20Place%20and%20Scans/Two%20Pointers%20In%20Place%20and%20Scans%20Animations.html) · ⬆ [00 Brain Map](../../00%20Brain%20Map.md)

## Java toolkit
| Need | Java |
|---|---|
| Write pointer | `nums[k++] = x` |
| Swap | `int t = a[i]; a[i] = a[j]; a[j] = t;` |
| Vowel test | `"aeiouAEIOU".indexOf(ch) >= 0` |
| Last index per letter | `int[] last = new int[26]` |
| Mutable string | `char[] c = s.toCharArray(); … new String(c)` |
| Sentinels | `("L" + s + "R").toCharArray()` |

## Patterns in this folder
```mermaid
graph LR
  T((One pass, two pointers)) --> W[Read and write<br/>Remove Duplicates I and II, Rearrange by Sign, Pivot]
  T --> P[Partition by swapping<br/>Sort Colors, Parity, Reverse Vowels]
  T --> E[Squeeze the ends<br/>Similar Ends, Furthest Houses, Longest Word]
  T --> R[Runs and segments<br/>Longest Mountain, Push Dominoes, Alternating Subarrays]
  T --> F[Furthest reach<br/>Partition Labels, Good Partitions]
  T --> S[Sorted prefix and suffix<br/>Unsorted Subarray, Subarray to Remove]
```

| # | Problem | Pattern | Mantra | Level |
|---|---|---|---|---|
| 1 | [Remove Duplicates from Sorted Array](Remove%20Duplicates%20from%20Sorted%20Array.md) | Read and write | nums[i] ≠ last kept → nums[k++] = nums[i] | Easy |
| 2 | [Remove Duplicates from Sorted Array II](Remove%20Duplicates%20from%20Sorted%20Array%20II.md) | Read and write | k < 2 or x ≠ nums[k − 2] → write | Medium |
| 3 | [Sort Colors](Sort%20Colors.md) | Dutch national flag, Counting sort | 0 → swap low, low++, mid++ · 1 → mid++ · 2 → swap high, high-- | Medium |
| 4 | [Sort Array By Parity](Sort%20Array%20By%20Parity.md) | Partition by swapping | even at i → i++ · odd at j → j-- · else swap | Easy |
| 5 | [Partition Array According to Given Pivot](Partition%20Array%20According%20to%20Given%20Pivot.md) | Read and write, Stable partition | i reads forward → lo · j reads backward → hi · pivots in [lo, hi] | Medium |
| 6 | [Rearrange Array Elements by Sign](Rearrange%20Array%20Elements%20by%20Sign.md) | Read and write | positive → pos += 2 · negative → neg += 2 | Medium |
| 7 | [Reverse Vowels of a String](Reverse%20Vowels%20of%20a%20String.md) | Squeeze the ends | skip non-vowels · swap vowels · i++, j-- | Easy |
| 8 | [Minimum Length of String After Deleting Similar Ends](Minimum%20Length%20of%20String%20After%20Deleting%20Similar%20Ends.md) | Squeeze the ends | ends equal → strip runs of ch · stop when they differ | Medium |
| 9 | [Longest Word in Dictionary through Deleting](Longest%20Word%20in%20Dictionary%20through%20Deleting.md) | Subsequence check | skip words that cannot win · isSubsequence · keep longest, then smallest | Medium |
| 10 | [Two Furthest Houses With Different Colors](Two%20Furthest%20Houses%20With%20Different%20Colors.md) | Squeeze the ends | from 0: last j with a different colour · from n − 1: first i with a different colour | Easy |
| 11 | [Push Dominoes](Push%20Dominoes.md) | Segments between forces | L…L / R…R → fill · R…L → close from both sides · L…R → stay | Medium |
| 12 | [Longest Mountain in Array](Longest%20Mountain%20in%20Array.md) | Runs and segments | base → up run → down run → length · base = end | Medium |
| 13 | [Shortest Subarray to be Removed to Make Array Sorted](Shortest%20Subarray%20to%20be%20Removed%20to%20Make%20Array%20Sorted.md) | Sorted prefix and suffix | suffix start j · for each prefix i: j until arr[j] ≥ arr[i] · remove j − i − 1 | Medium |
| 14 | [Shortest Unsorted Continuous Subarray](Shortest%20Unsorted%20Continuous%20Subarray.md) | Running max and min | end = last i with nums[i] < max · start = last i (from right) with nums[i] > min | Medium |
| 15 | [Partition Labels](Partition%20Labels.md) | Furthest reach | end = max(end, last[c]) · i == end → cut | Medium |
| 16 | [Count the Number of Good Partitions](Count%20the%20Number%20of%20Good%20Partitions.md) | Furthest reach, Counting | i > end → new block, result × 2 · end = max(end, last[x]) | Hard |
| 17 | [Count Alternating Subarrays](Count%20Alternating%20Subarrays.md) | Runs and segments | differs from previous → run + 1 · else 1 · count += run | Medium |

## Suggested learning order
1. [Remove Duplicates from Sorted Array](Remove%20Duplicates%20from%20Sorted%20Array.md) ⭐, [Sort Array By Parity](Sort%20Array%20By%20Parity.md), [Reverse Vowels of a String](Reverse%20Vowels%20of%20a%20String.md), [Rearrange Array Elements by Sign](Rearrange%20Array%20Elements%20by%20Sign.md)
2. [Remove Duplicates from Sorted Array II](Remove%20Duplicates%20from%20Sorted%20Array%20II.md), [Sort Colors](Sort%20Colors.md) ⭐, [Partition Array According to Given Pivot](Partition%20Array%20According%20to%20Given%20Pivot.md), [Two Furthest Houses With Different Colors](Two%20Furthest%20Houses%20With%20Different%20Colors.md)
3. [Minimum Length of String After Deleting Similar Ends](Minimum%20Length%20of%20String%20After%20Deleting%20Similar%20Ends.md), [Longest Word in Dictionary through Deleting](Longest%20Word%20in%20Dictionary%20through%20Deleting.md), [Count Alternating Subarrays](Count%20Alternating%20Subarrays.md), [Partition Labels](Partition%20Labels.md) ⭐
4. [Longest Mountain in Array](Longest%20Mountain%20in%20Array.md), [Shortest Unsorted Continuous Subarray](Shortest%20Unsorted%20Continuous%20Subarray.md) ⭐, [Push Dominoes](Push%20Dominoes.md), [Count the Number of Good Partitions](Count%20the%20Number%20of%20Good%20Partitions.md), [Shortest Subarray to be Removed to Make Array Sorted](Shortest%20Subarray%20to%20be%20Removed%20to%20Make%20Array%20Sorted.md)

## Connections to other folders
- [Two Pointers on Sorted Arrays - Pattern Map](../Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md) for pointers at both ends of a sorted array
- [Two Pointer Windows - Pattern Map](../Two%20Pointer%20Windows/Two%20Pointer%20Windows%20-%20Pattern%20Map.md) for windows that grow and shrink
