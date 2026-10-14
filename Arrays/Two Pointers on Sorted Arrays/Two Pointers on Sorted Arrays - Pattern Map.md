---
topic: Two Pointers on Sorted Arrays
type: pattern-map
tags: [java-brain, pattern-map]
---
# Two Pointers on Sorted Arrays: Pattern Map

> [!TIP]
> **🧠 One picture to keep**
> Sort first, then put **one pointer at each end**. The sum (or area) tells you which pointer is useless and can move.
> 1. **Pair sums**: too small → move left up, too big → move right down (Two Sum II, 3Sum, 3Sum Closest, 4Sum, 3Sum With Multiplicity).
> 2. **Count a whole block at once**: when the pair works, every index between also works (Valid Triangle Number, Number of Subsequences).
> 3. **Move the weaker side**: the shorter wall or lower max limits the answer (Container With Most Water, Trapping Rain Water).
> 4. **Pair smallest with largest**: balanced pairs (Minimize Maximum Pair Sum, Divide Players).
> 5. **Two arrays, two pointers**: walk both sorted lists together (Matching Players With Trainers, Maximum Distance Between a Pair).

**All animations:** [▶ Two Pointers on Sorted Arrays Animations](https://d9-cell.github.io/java-brain/Arrays/Two%20Pointers%20on%20Sorted%20Arrays/Two%20Pointers%20on%20Sorted%20Arrays%20Animations.html) · ⬆ [00 Brain Map](../../00%20Brain%20Map.md)

## Java toolkit
| Need | Java |
|---|---|
| Sort in place | `Arrays.sort(nums)` |
| Ends meet | `int i = 0, j = n - 1; while (i < j)` |
| Skip duplicates | `if (k > 0 && nums[k] == nums[k - 1]) continue;` |
| Sums that can overflow | `(long) a + b` |
| Fixed-size triple | `List.of(a, b, c)` |
| Powers of two mod p | precompute `pow[k] = pow[k - 1] * 2 % MOD` |

## Patterns in this folder
```mermaid
graph LR
  T((Sorted + two ends)) --> S[Pair sums<br/>Two Sum II, 3Sum, 3Sum Closest, 4Sum, 3Sum With Multiplicity]
  T --> B[Count a block<br/>Valid Triangle Number, Number of Subsequences]
  T --> W[Move the weaker side<br/>Container With Most Water, Trapping Rain Water]
  T --> P[Smallest with largest<br/>Minimize Maximum Pair Sum, Divide Players]
  T --> D[Two arrays<br/>Matching Players, Maximum Distance]
  H[Two Sum<br/>hash map, unsorted] -.-> S
```

| # | Problem | Pattern | Mantra | Level |
|---|---|---|---|---|
| 1 | [Two Sum](Two%20Sum.md) | Hash map, Complements | need = target − x · seen? → answer · else store x | Easy |
| 2 | [Two Sum II - Input Array Is Sorted](Two%20Sum%20II%20-%20Input%20Array%20Is%20Sorted.md) | Opposite ends | sum < t → i++ · sum > t → j-- · equal → done | Medium |
| 3 | [3Sum](3Sum.md) | Fix one + two pointers, Skip duplicates | fix k · i, j from both ends · skip repeats on k, i and j | Medium |
| 4 | [3Sum Closest](3Sum%20Closest.md) | Fix one + two pointers | fix k · track |sum − t| · move by sign | Medium |
| 5 | [3Sum With Multiplicity](3Sum%20With%20Multiplicity.md) | Fix one + two pointers, Counting | equal ends → m(m−1)/2 · else runs multiply | Medium |
| 6 | [4Sum](4Sum.md) | k-Sum recursion, Two pointers | kSum(k) = fix nums[i] + kSum(k − 1) · base: two pointers | Medium |
| 7 | [Valid Triangle Number](Valid%20Triangle%20Number.md) | Fix the largest, Count a block | fix k · ok → count += j − i, j-- · else i++ | Medium |
| 8 | [Container With Most Water](Container%20With%20Most%20Water.md) | Move the weaker side | area = width × min · move the shorter | Medium |
| 9 | [Trapping Rain Water (two pointers)](Trapping%20Rain%20Water%20%28two%20pointers%29.md) | Move the weaker side, Running maximum | leftMax < rightMax → settle left · else settle right | Hard |
| 10 | [Number of Subsequences That Satisfy the Given Sum Condition](Number%20of%20Subsequences%20That%20Satisfy%20the%20Given%20Sum%20Condition.md) | Count a block, Powers of two | fits → count += 2^(j − i), i++ · else j-- | Medium |
| 11 | [Minimize Maximum Pair Sum in Array](Minimize%20Maximum%20Pair%20Sum%20in%20Array.md) | Smallest with largest | sort · pair ends · max of pair sums | Medium |
| 12 | [Divide Players Into Teams of Equal Skill](Divide%20Players%20Into%20Teams%20of%20Equal%20Skill.md) | Smallest with largest, Counting | target = min + max · each end pair must match · sum products | Medium |
| 13 | [Maximum Matching of Players With Trainers](Maximum%20Matching%20of%20Players%20With%20Trainers.md) | Two arrays, Greedy matching | fits → i++ · j++ always | Medium |
| 14 | [Maximum Distance Between a Pair of Values](Maximum%20Distance%20Between%20a%20Pair%20of%20Values.md) | Two arrays | too big → i++ · ok → best = j − i, j++ | Medium |

## Suggested learning order
1. [Two Sum](Two%20Sum.md) ⭐, [Two Sum II - Input Array Is Sorted](Two%20Sum%20II%20-%20Input%20Array%20Is%20Sorted.md) ⭐, [Container With Most Water](Container%20With%20Most%20Water.md) ⭐
2. [3Sum](3Sum.md) ⭐, [3Sum Closest](3Sum%20Closest.md), [4Sum](4Sum.md), [Minimize Maximum Pair Sum in Array](Minimize%20Maximum%20Pair%20Sum%20in%20Array.md), [Divide Players Into Teams of Equal Skill](Divide%20Players%20Into%20Teams%20of%20Equal%20Skill.md)
3. [Valid Triangle Number](Valid%20Triangle%20Number.md), [Number of Subsequences That Satisfy the Given Sum Condition](Number%20of%20Subsequences%20That%20Satisfy%20the%20Given%20Sum%20Condition.md), [Maximum Matching of Players With Trainers](Maximum%20Matching%20of%20Players%20With%20Trainers.md), [Maximum Distance Between a Pair of Values](Maximum%20Distance%20Between%20a%20Pair%20of%20Values.md)
4. [Trapping Rain Water (two pointers)](Trapping%20Rain%20Water%20%28two%20pointers%29.md) ⭐, [3Sum With Multiplicity](3Sum%20With%20Multiplicity.md)

## Connections to other folders
- [Hash Map Pair Counting - Pattern Map](../Hash%20Map%20Pair%20Counting/Hash%20Map%20Pair%20Counting%20-%20Pattern%20Map.md) when the array is not sorted
- [Trapping Rain Water (using stack)](../../Stack/Trapping%20Rain%20Water%20%28using%20stack%29.md) for the stack version
- [Two Pointer Windows - Pattern Map](../Two%20Pointer%20Windows/Two%20Pointer%20Windows%20-%20Pattern%20Map.md) for pointers that move the same way
- [Sorting and Matching - Pattern Map](../../Greedy/Sorting%20and%20Matching/Sorting%20and%20Matching%20-%20Pattern%20Map.md) for greedy matching after a sort
