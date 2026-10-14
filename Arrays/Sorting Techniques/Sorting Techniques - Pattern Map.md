---
topic: Sorting Techniques
type: pattern-map
tags: [java-brain, pattern-map]
---
# Sorting Techniques: Pattern Map

> [!TIP]
> **🧠 One picture to keep**
> Sorting turns "anywhere in the array" into **"next to each other"**. Then a single scan of neighbours answers the question.
> 1. **Write the sort**: merge sort, counting sort, pancake flips, wiggle swaps (Sort an Array, Pancake Sorting, Wiggle Sort).
> 2. **Custom order**: compare a + b against b + a (Largest Number).
> 3. **Neighbours after sorting**: gaps, triangles, ends (Largest Perimeter Triangle, Widest Vertical Area, Minimum Time Difference, Three Moves).
> 4. **Greedy scan of sorted values**: groups and levels (Partition Array by K, Reduction Operations, Minimum Increment to Make Unique).
> 5. **Beat O(n log n)**: buckets (Maximum Gap) and counting inside merge sort (Count of Smaller Numbers After Self).

**All animations:** [▶ Sorting Techniques Animations](https://d9-cell.github.io/java-brain/Arrays/Sorting%20Techniques/Sorting%20Techniques%20Animations.html) · ⬆ [00 Brain Map](../../00%20Brain%20Map.md)

## Java toolkit
| Need | Java |
|---|---|
| Sort ints | `Arrays.sort(nums)` (dual-pivot quicksort) |
| Sort objects with a rule | `Arrays.sort(s, (a, b) -> (b + a).compareTo(a + b))` |
| Copy back a merged range | `System.arraycopy(tmp, lo, nums, lo, hi - lo + 1)` |
| Safe midpoint | `(lo + hi) >>> 1` |
| Minutes from "HH:MM" | `Integer.parseInt(t.substring(0, 2)) * 60 + Integer.parseInt(t.substring(3))` |
| Counting sort with negatives | shift by an offset: `count[x + offset]++` |

## Patterns in this folder
```mermaid
graph LR
  S((Sort first)) --> W[Write the sort<br/>Sort an Array, Pancake Sorting, Wiggle Sort]
  S --> O[Custom order<br/>Largest Number]
  S --> N[Neighbours<br/>Perimeter Triangle, Vertical Area, Time Difference, Three Moves]
  S --> G[Greedy scan<br/>Partition by K, Reduction Operations, Make Unique]
  B((Beat n log n)) --> X[Maximum Gap buckets, Count of Smaller After Self]
```

| # | Problem | Pattern | Mantra | Level |
|---|---|---|---|---|
| 1 | [Sort an Array](Sort%20an%20Array.md) | Merge sort, Counting sort | split · sort halves · merge smaller front · copy back | Medium |
| 2 | [Wiggle Sort](Wiggle%20Sort.md) | Local swaps | odd i: nums[i] < nums[i − 1] → swap · even i: nums[i] > nums[i − 1] → swap | Medium |
| 3 | [Pancake Sorting](Pancake%20Sorting.md) | Prefix flips | find max in [0, size) · flip(at) · flip(size − 1) | Medium |
| 4 | [Largest Number](Largest%20Number.md) | Custom order | compare (b + a) to (a + b) · join · all zeros → "0" | Medium |
| 5 | [Largest Perimeter Triangle](Largest%20Perimeter%20Triangle.md) | Neighbours after sorting | sort · nums[i − 2] + nums[i − 1] > nums[i] → perimeter | Easy |
| 6 | [Minimum Difference Between Largest and Smallest Value in Three Moves](Minimum%20Difference%20Between%20Largest%20and%20Smallest%20Value%20in%20Three%20Moves.md) | Neighbours after sorting | n ≤ 4 → 0 · min over k of nums[n − 4 + k] − nums[k] | Medium |
| 7 | [Minimum Increment to Make Array Unique](Minimum%20Increment%20to%20Make%20Array%20Unique.md) | Greedy scan, Counting | nums[i] ≤ prev → raise to prev + 1, moves += gap | Medium |
| 8 | [Partition Array Such That Maximum Difference Is K](Partition%20Array%20Such%20That%20Maximum%20Difference%20Is%20K.md) | Greedy scan | x − min > k → new group, min = x | Medium |
| 9 | [Reduction Operations to Make the Array Elements Equal](Reduction%20Operations%20to%20Make%20the%20Array%20Elements%20Equal.md) | Greedy scan, Levels | value changes → level++ · ops += level | Medium |
| 10 | [Widest Vertical Area Between Two Points Containing No Points](Widest%20Vertical%20Area%20Between%20Two%20Points%20Containing%20No%20Points.md) | Neighbours after sorting | sort x · max(x[i] − x[i − 1]) | Easy |
| 11 | [Minimum Time Difference](Minimum%20Time%20Difference.md) | Neighbours after sorting, Counting | minutes · duplicate → 0 · neighbour gaps · first + 1440 − last | Medium |
| 12 | [Maximum Gap](Maximum%20Gap.md) | Bucket sort, Pigeonhole | size = (hi − lo)/(n − 1) · bucket min/max · gap = next min − prev max | Medium |
| 13 | [Count of Smaller Numbers After Self](Count%20of%20Smaller%20Numbers%20After%20Self.md) | Merge sort counting | right first → movedRight++ · left placed → count += movedRight | Hard |

## Suggested learning order
1. [Sort an Array](Sort%20an%20Array.md) ⭐, [Widest Vertical Area Between Two Points Containing No Points](Widest%20Vertical%20Area%20Between%20Two%20Points%20Containing%20No%20Points.md), [Largest Perimeter Triangle](Largest%20Perimeter%20Triangle.md)
2. [Largest Number](Largest%20Number.md) ⭐, [Wiggle Sort](Wiggle%20Sort.md), [Minimum Time Difference](Minimum%20Time%20Difference.md), [Partition Array Such That Maximum Difference Is K](Partition%20Array%20Such%20That%20Maximum%20Difference%20Is%20K.md)
3. [Minimum Increment to Make Array Unique](Minimum%20Increment%20to%20Make%20Array%20Unique.md), [Reduction Operations to Make the Array Elements Equal](Reduction%20Operations%20to%20Make%20the%20Array%20Elements%20Equal.md), [Minimum Difference Between Largest and Smallest Value in Three Moves](Minimum%20Difference%20Between%20Largest%20and%20Smallest%20Value%20in%20Three%20Moves.md), [Pancake Sorting](Pancake%20Sorting.md)
4. [Maximum Gap](Maximum%20Gap.md), [Count of Smaller Numbers After Self](Count%20of%20Smaller%20Numbers%20After%20Self.md) ⭐

## Connections to other folders
- [Sorting and Matching - Pattern Map](../../Greedy/Sorting%20and%20Matching/Sorting%20and%20Matching%20-%20Pattern%20Map.md) for greedy problems that start with a sort
- [Two Pointers on Sorted Arrays - Pattern Map](../Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20-%20Pattern%20Map.md) for scanning sorted arrays from both ends
- [Sort Colors](../Two%20Pointers%20In%20Place%20and%20Scans/Sort%20Colors.md) for a three-way partition
- [Count Good Triplets in an Array](../../Segment%20Tree/Count%20Good%20Triplets%20in%20an%20Array.md) for counting with a Fenwick tree
