const W = (name, code, steps) => [{ name, code, steps }];
const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const PT = (o) => { const m = {}; for (const [k, v] of Object.entries(o)) if (v !== undefined && v !== null && v >= 0) m[v] = m[v] ? m[v] + ',' + k : k; return m; };

const C_RD = `
int k = 1;
for (int i = 1; i < nums.length; i++)
    if (nums[i] != nums[k - 1]) nums[k++] = nums[i];
return k;`;
{
  const a = [0, 0, 1, 1, 1, 2, 2, 3], r = recorder(); let k = 1;
  for (let i = 1; i < a.length; i++) { const nw = a[i] !== a[k - 1]; if (nw) a[k++] = a[i]; r.step(ln(C_RD, 'nums[k++]'), `read ${a[i]} at ${i}: ${nw ? 'new value → write at ' + (k - 1) : 'same as last kept → skip'}.`, [A('nums', a, { ptr: PT({ i, k }), done: range(0, k - 1), active: [i] })], { k }); }
  r.step(ln(C_RD, 'return k'), `k = <b>${k}</b>: [${a.slice(0, k)}].`, [A('nums', a, { done: range(0, k - 1), ghost: range(k, a.length - 1) })]);
  ANIM['Remove Duplicates from Sorted Array'] = W('Read and write pointers', C_RD, r.steps);
}

const C_R2 = `
for (int x : nums)
    if (k < 2 || x != nums[k - 2]) nums[k++] = x;
return k;`;
{
  const a = [1, 1, 1, 2, 2, 3], src = a.slice(), r = recorder(); let k = 0;
  src.forEach((x, i) => { const w = k < 2 || x !== a[k - 2]; if (w) a[k++] = x; r.step(ln(C_R2, 'nums[k++]'), `x = ${x}: ${k - (w ? 1 : 0) < 2 ? 'fewer than 2 kept' : `two back is ${a[k - (w ? 3 : 2)]}`} → ${w ? 'write' : 'third copy, skip'}.`, [A('nums', a, { ptr: PT({ k }), done: range(0, k - 1), active: [i] })], { k }); });
  r.step(ln(C_R2, 'return k'), `k = <b>${k}</b>: [${a.slice(0, k)}].`, [A('nums', a, { done: range(0, k - 1), ghost: range(k, a.length - 1) })]);
  ANIM['Remove Duplicates from Sorted Array II'] = W('Read and write pointers', C_R2, r.steps);
}

const C_SCc = `
for (int x : nums) count[x]++;
for (int c = 0; c < 3; c++)
    while (count[c]-- > 0) nums[k++] = c;`;
const C_SC = `
while (mid <= high) {
    if (nums[mid] == 0) swap(nums, low++, mid++);
    else if (nums[mid] == 1) mid++;
    else swap(nums, mid, high--);
}`;
{
  const a0 = [2, 0, 2, 1, 1, 0], r1 = recorder();
  r1.step(ln(C_SCc, 'count[x]++'), 'Count: three colours, two of each.', [A('nums', a0), A('count', [2, 2, 2])]);
  r1.step(ln(C_SCc, 'nums[k++] = c'), 'Rewrite: 0, 0, 1, 1, 2, 2.', [A('nums', [0, 0, 1, 1, 2, 2], { done: range(0, 5) })]);
  const a = a0.slice(), r = recorder(); let lo = 0, mid = 0, hi = a.length - 1;
  while (mid <= hi) { const v = a[mid]; const at = mid; if (v === 0) { [a[lo], a[mid]] = [a[mid], a[lo]]; lo++; mid++; } else if (v === 1) mid++; else { [a[mid], a[hi]] = [a[hi], a[mid]]; hi--; } r.step(ln(C_SC, v === 0 ? 'low++' : v === 1 ? 'mid++;' : 'high--'), `nums[${at}] = ${v}: ${v === 0 ? 'swap to low' : v === 1 ? 'leave it' : 'swap to high, recheck mid'}.`, [A('nums', a, { ptr: PT({ low: lo, mid, high: hi }), done: [...range(0, lo - 1), ...range(hi + 1, a.length - 1)] })], { low: lo, mid, high: hi }); }
  ANIM['Sort Colors'] = [{ name: 'Counting', code: C_SCc, steps: r1.steps }, { name: 'Dutch national flag', code: C_SC, steps: r.steps }];
}

const C_PA = `
while (i < j) {
    if (nums[i] % 2 == 0) i++;
    else if (nums[j] % 2 == 1) j--;
    else { swap nums[i] and nums[j]; i++; j--; }
}`;
{
  const a = [3, 1, 2, 4, 7, 6], r = recorder(); let i = 0, j = a.length - 1;
  while (i < j) { let say, line; if (a[i] % 2 === 0) { say = `${a[i]} is even → i++`; line = 'i++;'; } else if (a[j] % 2 === 1) { say = `${a[j]} is odd → j--`; line = 'j--;'; } else { say = `swap ${a[i]} and ${a[j]}`; line = 'swap'; } r.step(ln(C_PA, line), say + '.', [A('nums', a, { ptr: PT({ i, j }), active: [i, j], done: [...range(0, i - 1), ...range(j + 1, a.length - 1)] })]); if (a[i] % 2 === 0) i++; else if (a[j] % 2 === 1) j--; else { [a[i], a[j]] = [a[j], a[i]]; i++; j--; } }
  r.step(ln(C_PA, 'while'), `Evens first: [${a}].`, [A('nums', a, { done: range(0, a.length - 1) })]);
  ANIM['Sort Array By Parity'] = W('Two-ended swap', C_PA, r.steps);
}

const C_PV = `
for (int i = 0, j = n - 1; i < n; i++, j--) {
    if (nums[i] < pivot) result[lo++] = nums[i];
    if (nums[j] > pivot) result[hi--] = nums[j];
}
while (lo <= hi) result[lo++] = pivot;`;
{
  const a = [9, 12, 5, 10, 14, 3, 10], pv = 10, n = 7, res = Array(n).fill('·'), r = recorder(); let lo = 0, hi = n - 1;
  for (let i = 0, j = n - 1; i < n; i++, j--) { const parts = []; if (a[i] < pv) { res[lo++] = a[i]; parts.push(`${a[i]} < ${pv} → front`); } if (a[j] > pv) { res[hi--] = a[j]; parts.push(`${a[j]} > ${pv} → back`); } r.step(ln(C_PV, 'result[hi--]'), `i = ${i}, j = ${j}: ${parts.join(', ') || 'nothing to place'}.`, [A('nums', a, { ptr: PT({ i, j }), active: [i, j] }), A('result', res, { ptr: PT({ lo, hi }) })]); }
  while (lo <= hi) res[lo++] = pv;
  r.step(ln(C_PV, 'while (lo <= hi)'), `Fill the middle with ${pv}: [${res}].`, [A('result', res, { done: range(0, n - 1) })]);
  ANIM['Partition Array According to Given Pivot'] = W('Two write pointers', C_PV, r.steps);
}

const C_RS = `
for (int x : nums) {
    if (x > 0) { result[pos] = x; pos += 2; }
    else { result[neg] = x; neg += 2; }
}`;
{
  const a = [3, 1, -2, -5, 2, -4], res = Array(6).fill('·'), r = recorder(); let pos = 0, neg = 1;
  a.forEach((x, i) => { const at = x > 0 ? pos : neg; res[at] = x; if (x > 0) pos += 2; else neg += 2; r.step(ln(C_RS, x > 0 ? 'result[pos]' : 'result[neg]'), `${x} is ${x > 0 ? 'positive' : 'negative'} → slot ${at}.`, [A('nums', a, { active: [i] }), A('result', res, { active: [at], ptr: PT({ pos: pos < 6 ? pos : -1, neg: neg < 6 ? neg : -1 }) })]); });
  ANIM['Rearrange Array Elements by Sign'] = W('Two write pointers', C_RS, r.steps);
}

const C_RV = `
while (i < j) {
    if (!isVowel(c[i])) i++;
    else if (!isVowel(c[j])) j--;
    else { swap c[i] and c[j]; i++; j--; }
}`;
{
  const c = 'leetcode'.split(''), V = ch => 'aeiouAEIOU'.includes(ch), r = recorder(); let i = 0, j = c.length - 1;
  while (i < j) { let say, line; if (!V(c[i])) { say = `'${c[i]}' is not a vowel → i++`; line = 'i++;'; } else if (!V(c[j])) { say = `'${c[j]}' is not a vowel → j--`; line = 'j--;'; } else { say = `swap '${c[i]}' and '${c[j]}'`; line = 'swap'; } r.step(ln(C_RV, line), say + '.', [A('s', c, { ptr: PT({ i, j }), active: [i, j] })]); if (!V(c[i])) i++; else if (!V(c[j])) j--; else { [c[i], c[j]] = [c[j], c[i]]; i++; j--; } }
  r.step(ln(C_RV, 'while'), `Result <b>"${c.join('')}"</b>.`, [A('s', c, { done: c.map((ch, k) => V(ch) ? k : -1).filter(k => k >= 0) })]);
  ANIM['Reverse Vowels of a String'] = W('Two pointers', C_RV, r.steps);
}

const C_ME = `
while (i < j && s.charAt(i) == s.charAt(j)) {
    char ch = s.charAt(i);
    while (i <= j && s.charAt(i) == ch) i++;
    while (j >= i && s.charAt(j) == ch) j--;
}
return j - i + 1;`;
{
  const s = 'cabaabac'.split(''), r = recorder(); let i = 0, j = s.length - 1;
  while (i < j && s[i] === s[j]) { const ch = s[i]; r.step(ln(C_ME, 'char ch'), `Both ends are '${ch}'.`, [A('s', s, { ptr: PT({ i, j }), active: [i, j], ghost: [...range(0, i - 1), ...range(j + 1, s.length - 1)] })]); while (i <= j && s[i] === ch) i++; while (j >= i && s[j] === ch) j--; r.step(ln(C_ME, 's.charAt(j) == ch'), `Ate every '${ch}' at both ends.`, [A('s', s, { ptr: PT({ i, j }), ghost: [...range(0, i - 1), ...range(j + 1, s.length - 1)] })]); }
  r.step(ln(C_ME, 'return'), `Length left: <b>${Math.max(0, j - i + 1)}</b>.`, [A('s', s, { ghost: [...range(0, i - 1), ...range(j + 1, s.length - 1)], done: range(i, j) })]);
  ANIM['Minimum Length of String After Deleting Similar Ends'] = W('Two pointers', C_ME, r.steps);
}

const C_LW = `
for (int j = 0; j < s.length() && i < w.length(); j++)
    if (w.charAt(i) == s.charAt(j)) i++;
return i == w.length();`;
{
  const s = 'abpcplea'.split(''), r = recorder();
  for (const w of ['ale', 'apple', 'monkey']) { const wa = w.split(''); let i = 0; for (let j = 0; j < s.length && i < wa.length; j++) { const m = wa[i] === s[j]; if (m) i++; if (m) r.step(ln(C_LW, 'i++'), `"${w}": '${s[j]}' matches → i = ${i}.`, [A('s', s, { active: [j] }), A('word', wa, { done: range(0, i - 1) })]); } r.step(ln(C_LW, 'return'), `"${w}" ${i === wa.length ? 'is' : 'is not'} a subsequence${w === 'apple' ? ' and is longer → best' : ''}.`, [A('word', wa, { done: range(0, i - 1), bad: i < wa.length ? [i] : [] })]); }
  ANIM['Longest Word in Dictionary through Deleting'] = W('Two-pointer subsequence check', C_LW, r.steps);
}

const C_FH = `
for (int j = n - 1; j > 0; j--)
    if (colors[j] != colors[0]) { best = j; break; }
for (int i = 0; i < n - 1; i++)
    if (colors[i] != colors[n - 1]) { best = Math.max(best, n - 1 - i); break; }`;
{
  const c = [1, 8, 3, 8, 3], r = recorder();
  r.step(ln(C_FH, 'best = j'), 'From house 0 (colour 1): the last house (3) differs → distance 4.', [A('colors', c, { active: [0, 4] })], { best: 4 });
  r.step(ln(C_FH, 'n - 1 - i'), 'From the last house (3): house 0 (1) already differs → distance 4. Answer <b>4</b>.', [A('colors', c, { done: [0, 4] })], { best: 4 });
  ANIM['Two Furthest Houses With Different Colors'] = W('Check both ends', C_FH, r.steps);
}

const C_PD = `
if (d[prev] == d[i]) {
    for (int k = prev + 1; k < i; k++) d[k] = d[i];
} else if (d[prev] == 'R' && d[i] == 'L') {
    for (int lo = prev + 1, hi = i - 1; lo < hi; lo++, hi--) {
        d[lo] = 'R';
        d[hi] = 'L';
    }
}
prev = i;`;
{
  const d = ('L' + '.L.R...LR..L..' + 'R').split(''), r = recorder(); let prev = 0;
  for (let i = 1; i < d.length; i++) { if (d[i] === '.') continue; const a = d[prev], b = d[i]; let say, line; if (a === b) { for (let k = prev + 1; k < i; k++) d[k] = b; say = `${a}…${b}: fill the gap with ${b}`; line = 'd[k] = d[i]'; } else if (a === 'R' && b === 'L') { for (let lo = prev + 1, hi = i - 1; lo < hi; lo++, hi--) { d[lo] = 'R'; d[hi] = 'L'; } say = 'R…L: close in from both sides'; line = "d[lo] = 'R'"; } else { say = 'L…R: the gap stays standing'; line = 'prev = i'; } if (i - prev > 1 || a === 'R' && b === 'L') r.step(ln(C_PD, line), say + '.', [A('dominoes (with sentinels)', d, { ptr: PT({ prev, i }), active: [prev, i], done: range(prev + 1, i - 1) })]); prev = i; }
  r.step(ln(C_PD, 'prev = i'), `Final: <b>${d.slice(1, -1).join('')}</b>.`, [A('result', d.slice(1, -1))]);
  ANIM['Push Dominoes'] = W('Two pointers over segments', C_PD, r.steps);
}

const C_LM = `
if (end + 1 < n && arr[end] < arr[end + 1]) {
    while (end + 1 < n && arr[end] < arr[end + 1]) end++;
    if (end + 1 < n && arr[end] > arr[end + 1]) {
        while (end + 1 < n && arr[end] > arr[end + 1]) end++;
        best = Math.max(best, end - base + 1);
    }
}
base = Math.max(end, base + 1);`;
{
  const a = [2, 1, 4, 7, 3, 2, 5, 6, 1], n = a.length, r = recorder(); let best = 0, base = 0;
  while (base < n) { let end = base; if (end + 1 < n && a[end] < a[end + 1]) { while (end + 1 < n && a[end] < a[end + 1]) end++; const peak = end; if (end + 1 < n && a[end] > a[end + 1]) { while (end + 1 < n && a[end] > a[end + 1]) end++; best = Math.max(best, end - base + 1); r.step(ln(C_LM, 'best = Math.max'), `base ${base}: up to peak ${a[peak]}, down to index ${end} → length ${end - base + 1}. best ${best}.`, [A('arr', a, { ptr: PT({ base, peak, end }), done: range(base, end) })], { best }); } else r.step(ln(C_LM, 'while (end + 1 < n && arr[end] < arr[end + 1])'), `base ${base}: climbs but never descends.`, [A('arr', a, { ptr: PT({ base, end }), warn: range(base, end) })], { best }); } base = Math.max(end, base + 1); }
  ANIM['Longest Mountain in Array'] = W('Walk up then down', C_LM, r.steps);
}

const C_SR = `
while (j > 0 && arr[j - 1] <= arr[j]) j--;
int best = j;
for (int i = 0; i < n; i++) {
    if (i > 0 && arr[i] < arr[i - 1]) break;
    while (j < n && arr[j] < arr[i]) j++;
    best = Math.min(best, j - i - 1);
}`;
{
  const a = [1, 2, 3, 10, 4, 2, 3, 5], n = a.length, r = recorder(); let j = n - 1;
  while (j > 0 && a[j - 1] <= a[j]) j--;
  let best = j; r.step(ln(C_SR, 'int best'), `Sorted suffix starts at ${j}. Removing everything before it costs ${j}.`, [A('arr', a, { ptr: PT({ j }), done: range(j, n - 1) })], { best });
  for (let i = 0; i < n; i++) { if (i > 0 && a[i] < a[i - 1]) { r.step(ln(C_SR, 'break'), `arr[${i}] breaks the sorted prefix → stop. Answer <b>${best}</b>.`, [A('arr', a, { bad: [i] })], { best }); break; } while (j < n && a[j] < a[i]) j++; best = Math.min(best, j - i - 1); r.step(ln(C_SR, 'best = Math.min'), `keep prefix up to ${i} (${a[i]}), suffix from ${j}: remove ${j - i - 1}. best ${best}.`, [A('arr', a, { ptr: PT({ i, j }), done: [...range(0, i), ...range(j, n - 1)], ghost: range(i + 1, j - 1) })], { best }); }
  ANIM['Shortest Subarray to be Removed to Make Array Sorted'] = W('Prefix and suffix pointers', C_SR, r.steps);
}

const C_SU = `
for (int i = 0; i < n; i++) {
    max = Math.max(max, nums[i]);
    if (nums[i] < max) end = i;
    min = Math.min(min, nums[n - 1 - i]);
    if (nums[n - 1 - i] > min) start = n - 1 - i;
}`;
{
  const a = [2, 6, 4, 8, 10, 9, 15], n = 7, r = recorder(); let mx = -Infinity, mn = Infinity, end = -1, start = 0;
  for (let i = 0; i < n; i++) { mx = Math.max(mx, a[i]); if (a[i] < mx) end = i; const k = n - 1 - i; mn = Math.min(mn, a[k]); if (a[k] > mn) start = k; r.step(ln(C_SU, 'if (nums[n - 1 - i] > min)'), `left ${a[i]} vs max ${mx}${a[i] < mx ? ' → end = ' + i : ''}; right ${a[k]} vs min ${mn}${a[k] > mn ? ' → start = ' + k : ''}.`, [A('nums', a, { ptr: PT({ i, k }), active: [i, k], warn: end >= 0 ? range(start, end) : [] })], { max: mx, min: mn, start, end }); }
  r.step(ln(C_SU, 'start = n - 1 - i'), `Sort [${start}, ${end}] → length <b>${end - start + 1}</b>.`, [A('nums', a, { done: range(start, end) })]);
  ANIM['Shortest Unsorted Continuous Subarray'] = W('One pass both ways', C_SU, r.steps);
}

const C_PL = `
for (int i = 0; i < s.length(); i++) {
    end = Math.max(end, last[s.charAt(i) - 'a']);
    if (i == end) {
        sizes.add(end - start + 1);
        start = i + 1;
    }
}`;
{
  const s = 'ababcbacadefegdehijhklij'.split(''), last = {}, r = recorder(), sizes = []; s.forEach((c, i) => last[c] = i);
  let start = 0, end = 0;
  for (let i = 0; i < s.length; i++) { const old = end; end = Math.max(end, last[s[i]]); if (i === end) { sizes.push(end - start + 1); r.step(ln(C_PL, 'sizes.add'), `i = ${i} reaches end → cut a part of size ${end - start + 1}.`, [A('s', s, { ptr: PT({ start, i }), done: range(start, i) }), R('sizes', sizes)]); start = i + 1; } else if (end !== old || i === start) r.step(ln(C_PL, 'end = Math.max'), `'${s[i]}' last appears at ${last[s[i]]} → end ${end}.`, [A('s', s, { ptr: PT({ start, i, end }), warn: range(start, end), active: [i] }), R('sizes', sizes)], { end }); }
  ANIM['Partition Labels'] = W('Last index + furthest reach', C_PL, r.steps);
}

const C_GP = `
for (int i = 0; i < nums.length; i++) {
    if (i > end) result = result * 2 % MOD;
    end = Math.max(end, last.get(nums[i]));
}`;
{
  const a = [1, 2, 1, 3, 4, 3, 5], last = {}, r = recorder(); a.forEach((x, i) => last[x] = i);
  let end = 0, res = 1;
  for (let i = 0; i < a.length; i++) { const cut = i > end; if (cut) res *= 2; end = Math.max(end, last[a[i]]); r.step(ln(C_GP, cut ? 'result * 2' : 'end = Math.max'), `${a[i]}${cut ? ': a new block starts → result × 2' : ''}, its last index ${last[a[i]]} → end ${end}. result ${res}.`, [A('nums', a, { ptr: PT({ i, end }), active: [i] })], { result: res }); }
  r.step(ln(C_GP, 'result * 2'), `Blocks [1,2,1] [3,4,3] [5]: 2 gaps → <b>${res}</b> partitions.`, [R('answer', [res], { done: [0] })]);
  ANIM['Count the Number of Good Partitions'] = W('Furthest reach + doubling', C_GP, r.steps);
}

const C_CA = `
for (int i = 0; i < nums.length; i++) {
    run = (i > 0 && nums[i] != nums[i - 1]) ? run + 1 : 1;
    count += run;
}`;
{
  const a = [0, 1, 1, 0, 1, 0], r = recorder(); let run = 0, c = 0;
  a.forEach((x, i) => { run = i > 0 && x !== a[i - 1] ? run + 1 : 1; c += run; r.step(ln(C_CA, 'count += run'), `${x}: run ending here ${run} → +${run}. count ${c}.`, [A('nums', a, { active: [i], done: range(i - run + 1, i - 1) })], { run, count: c }); });
  ANIM['Count Alternating Subarrays'] = W('Run length', C_CA, r.steps);
}
