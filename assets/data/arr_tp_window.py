def P(title, java, src, diff, pats, hook, mantra, statement, insight, approaches, recall, connected=(), companies=None, gotcha=None, url=None):
    return dict(title=title, java=java, src=src, diff=diff, patterns=pats, hook=hook, mantra=mantra, statement=statement, insight=insight,
                approaches=approaches, recall=recall, connected=list(connected), companies=companies, gotcha=gotcha, url=url)
A = lambda name, code, t, s, explain=None: dict(name=name, code=code, time=t, space=s, explain=explain)
CHK = 'Checked against a brute-force version on random inputs when it was written.'
TOPIC = {
    'name': 'Two Pointer Windows', 'dir': 'Arrays/Two Pointer Windows', 'tag': 'arrays', 'anim': 'Two Pointer Windows Animations.html',
    'hook': 'Both pointers move **the same way**. j grows the window; i shrinks it **only until the rule holds again**.\n1. **Unique window**: shrink while the new item repeats (Longest Substring Without Repeating, Maximum Erasure Value).\n2. **Budget window**: at most k bad items inside (Max Consecutive Ones III).\n3. **Sort, then a value window**: max − min or max / min is bounded (K Scores, Maximum Beauty, Minimum Removals to Balance, Make Array Continuous).\n4. **No monotone rule → grow every start**: O(n²) with running counts (Longest Balanced Subarray I, Longest Balanced Substring I).',
    'toolkit': '''| Need | Java |
|---|---|
| Window set | `Set<Character> window = new HashSet<>()` |
| Last index per char | `int[] last = new int[128]; Arrays.fill(last, -1)` |
| Window length | `j - i + 1` |
| Sorted distinct values | `Arrays.stream(nums).sorted().distinct().toArray()` |
| Ratio without overflow | `(long) k * nums[i] < nums[j]` |''',
    'mermaid': '''graph LR
  W((Same-direction window)) --> U[Unique items<br/>Longest Substring, Maximum Erasure Value]
  W --> B[Budget of k<br/>Max Consecutive Ones III]
  W --> S[Sort then value window<br/>K Scores, Maximum Beauty, Balance Array, Array Continuous]
  W --> G[Grow every start<br/>Longest Balanced Subarray I, Substring I]''',
    'order': '1. [[Longest Substring Without Repeating Characters]] ⭐, [[Max Consecutive Ones III]] ⭐, [[Minimum Difference Between Highest and Lowest of K Scores]]\n2. [[Maximum Erasure Value]], [[Maximum Beauty of an Array After Applying Operation]], [[Minimum Removals to Balance Array]]\n3. [[Minimum Number of Operations to Make Array Continuous]], [[Longest Balanced Subarray I]], [[Longest Balanced Substring I]]',
    'cross': ['[[Sliding Window - Pattern Map]] for many more window problems', '[[Longest Balanced Subarray II]] and [[Longest Balanced Substring II]] for the faster follow-ups', '[[Two Pointers on Sorted Arrays - Pattern Map]] for pointers from both ends'],
    'problems': [
        P('Longest Substring Without Repeating Characters', 'LongestSubstringWithoutRepeatingCharacters', 'LeetCode 3', 'Medium', ['Unique window'],
          'Grow j. If s[j] is already inside, **drop from the left until it is gone**. Or jump i straight past its last copy.', 'repeat → move i past it · best = j − i + 1',
          'Return the length of the longest substring of s without repeating characters.',
          'Each pointer only moves forward, so the set version is O(n) even with its inner loop.',
          [A('Set window', ['lengthOfLongestSubstring'], 'O(n)', 'O(charset)'),
           A('Last-index jump', ['lengthOfLongestSubstringJump'], 'O(n)', 'O(128)', 'Store where each character was last seen; i jumps to one past it, but never backwards.')],
          [('Why max(i, last + 1)?', 'The old copy may be left of the window already.'), ('Set or array?', 'An int[128] is faster for ASCII.')],
          ['[[Maximum Erasure Value]]', '[[Longest K unique characters substring]]'], companies=['Amazon', 'Google', 'Microsoft'], gotcha=CHK),
        P('Max Consecutive Ones III', 'MaxConsecutiveOnesIII', 'LeetCode 1004', 'Medium', ['Budget window'],
          'The window may hold **at most k zeros**. Too many → move i until one zero leaves.', 'zero in → zeros++ · zeros > k → shrink',
          'nums is binary. Return the longest run of 1s possible after flipping at most k zeros.',
          'Flipping k zeros means finding the longest window with at most k zeros.',
          [A('Shrinking window', ['longestOnes'], 'O(n)', 'O(1)'),
           A('Window that never shrinks', ['longestOnesNoShrink'], 'O(n)', 'O(1)', 'Once a size is reached the window only slides; its final size is the best seen.')],
          [('Why may the window stay invalid in the no-shrink version?', 'It never gets smaller, so its size remembers the best.'), ('Same as?', 'Longest Subarray of 1s After Deleting One Element with k = 1.')],
          ['[[Longest Subarray of 1\'s After Deleting One Element]]', '[[Maximize the Confusion of an Exam]]'], companies=['Meta'], gotcha=CHK),
        P('Maximum Erasure Value', 'MaximumErasureValue', 'LeetCode 1695', 'Medium', ['Unique window', 'Running sum'],
          'Longest Substring Without Repeating, but score the window by **its sum**.', 'repeat → remove from left (sum −=) · add (sum +=) · best = max',
          'Erase one subarray with distinct elements; its score is its sum. Return the maximum score.',
          'All values are positive, so the sum only grows as the window grows.',
          [A('Unique window + sum', ['maximumUniqueSubarray'], 'O(n)', 'O(maxValue)')],
          [('Why a boolean array?', 'Values are at most 10⁴.'), ('Prefix-sum version?', 'Window sum = prefix[j + 1] − prefix[i].')],
          ['[[Longest Substring Without Repeating Characters]]', '[[Maximum Sum of Distinct Subarrays With Length K]]'], gotcha=CHK),
        P('Minimum Difference Between Highest and Lowest of K Scores', 'MinimumDifferenceBetweenHighestAndLowestOfKScores', 'LeetCode 1984', 'Easy', ['Sort then value window'],
          'After sorting, the best k scores are **k neighbours**. Slide a window of k: spread = last − first.', 'sort · min over i of nums[i + k − 1] − nums[i]',
          'Pick k scores so that highest − lowest is as small as possible. Return that difference.',
          'Any chosen set can be replaced by the consecutive run between its min and max without making the spread larger.',
          [A('Sort + fixed window', ['minimumDifference'], 'O(n log n)', 'O(1)')],
          [('Why consecutive?', 'Gaps in a choice can be filled without changing min or max.'), ('k = 1?', 'Answer 0.')],
          ['[[Maximum Beauty of an Array After Applying Operation]]'], gotcha=CHK),
        P('Longest Balanced Subarray I', 'LongestBalancedSubarrayI', 'LeetCode 3719', 'Medium', ['Grow every start'],
          'No pointer rule fits (adding numbers can fix or break balance), so **grow every start** and keep two sets of distinct evens and odds.', 'for i: for j: add to even or odd set · sizes equal → best',
          'A subarray is balanced when its number of distinct even values equals its number of distinct odd values. Return the longest balanced subarray length.',
          'n ≤ 1500 makes O(n²) with O(1) set updates fine. Part II needs a segment tree over prefix balances.',
          [A('Try every start', ['longestBalanced'], 'O(n²)', 'O(n)')],
          [('Why no sliding window?', 'Balance is not monotone as the window grows.'), ('Faster idea?', 'Segment tree on +1/−1 at first occurrences ([[Longest Balanced Subarray II]]).')],
          ['[[Longest Balanced Subarray II]]', '[[Longest Balanced Substring I]]'], gotcha=CHK),
        P('Longest Balanced Substring I', 'LongestBalancedSubstringI', 'LeetCode 3713', 'Medium', ['Grow every start', 'Counting'],
          'A window is balanced when every letter in it appears equally often, i.e. **maxFreq × distinct == length**.', 'for i: for j: freq++ · maxFreq · distinct · check product',
          'A substring is balanced when all distinct characters in it occur the same number of times. Return the longest balanced substring length.',
          'The frequencies add up to the length and none is above maxFreq, so the product test means all are equal, in O(1) instead of scanning 26 counts.',
          [A('Try every start', ['longestBalanced'], 'O(n²)', 'O(26)')],
          [('Why does the product test work?', 'Sum of freqs = length ≤ maxFreq · distinct, equal only if all are maxFreq.'), ('Part II?', 'Only a, b, c: prefix differences in a map ([[Longest Balanced Substring II]]).')],
          ['[[Longest Balanced Substring II]]', '[[Longest Balanced Subarray I]]'], gotcha=CHK),
        P('Minimum Number of Operations to Make Array Continuous', 'MinimumNumberOfOperationsToMakeArrayContinuous', 'LeetCode 2009', 'Hard', ['Sort then value window'],
          'Keep as many values as possible. Sort the **distinct** values; for each start u[i], count values inside **[u[i], u[i] + n − 1]**.', 'dedupe + sort · j until u[j] > u[i] + n − 1 · keep = j − i',
          'In one operation you replace any element with any integer. Make nums continuous (all distinct and max − min == n − 1) with the fewest operations.',
          'The final array is a range of n consecutive integers. Values already inside that range stay; everything else (including duplicates) changes.',
          [A('Dedupe + sliding window', ['minOperations'], 'O(n log n)', 'O(n)')],
          [('Why remove duplicates first?', 'Only one copy of a value can stay.'), ('Why n − 1 and not u.length − 1?', 'The final range length depends on the original n.')],
          ['[[Minimum Difference Between Highest and Lowest of K Scores]]'], companies=['Google'], gotcha=CHK),
        P('Maximum Beauty of an Array After Applying Operation', 'MaximumBeautyOfAnArrayAfterApplyingOperation', 'LeetCode 2779', 'Medium', ['Sort then value window', 'Intervals'],
          'Each x can become anything in **[x − k, x + k]**. Values can meet when **max − min ≤ 2k**, so find the widest such sorted window.', 'sort · shrink while nums[j] − nums[i] > 2k · best = j − i + 1',
          'Each index may be changed once to any value in [nums[i] − k, nums[i] + k]. Return the longest subsequence of equal values possible.',
          'Equal values need overlapping intervals; equal-length intervals overlap exactly when their centres are at most 2k apart.',
          [A('Sort + sliding window', ['maximumBeauty'], 'O(n log n)', 'O(1)')],
          [('Why 2k?', 'Two intervals of radius k overlap when their centres are ≤ 2k apart.'), ('Interval view?', 'Maximum number of overlapping intervals.')],
          ['[[Minimum Removals to Balance Array]]', '[[Frequency of the Most Frequent Element]]'], gotcha=CHK),
        P('Minimum Removals to Balance Array', 'MinimumRemovalsToBalanceArray', 'LeetCode 3634', 'Medium', ['Sort then value window'],
          'Keep the largest sorted window with **max ≤ k × min**, remove the rest.', 'sort · shrink while k · nums[i] < nums[j] · removals = n − keep',
          'An array is balanced when its max is at most k times its min. Return the minimum number of removals to make nums balanced.',
          'Any kept set can be widened to the whole sorted range between its min and max without breaking the ratio.',
          [A('Sort + sliding window', ['minRemoval'], 'O(n log n)', 'O(1)')],
          [('Why long?', 'k · nums[i] can reach 10¹⁴.'), ('Same idea?', 'Maximum Beauty with a ratio instead of a difference.')],
          ['[[Maximum Beauty of an Array After Applying Operation]]'], gotcha=CHK),
    ]
}
