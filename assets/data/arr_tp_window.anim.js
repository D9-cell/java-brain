const W = (name, code, steps) => [{ name, code, steps }];
const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const PT = (o) => { const m = {}; for (const [k, v] of Object.entries(o)) if (v !== undefined && v !== null && v >= 0) m[v] = m[v] ? m[v] + ',' + k : k; return m; };

const C_LS = `
for (int j = 0; j < s.length(); j++) {
    while (window.contains(s.charAt(j))) window.remove(s.charAt(i++));
    window.add(s.charAt(j));
    best = Math.max(best, j - i + 1);
}`;
const C_LJ = `
for (int j = 0; j < s.length(); j++) {
    i = Math.max(i, last[s.charAt(j)] + 1);
    last[s.charAt(j)] = j;
    best = Math.max(best, j - i + 1);
}`;
{
  const s = 'abcabcbb'.split(''), r = recorder(); let i = 0, best = 0; const set = new Set();
  for (let j = 0; j < s.length; j++) { let dropped = []; while (set.has(s[j])) { set.delete(s[i]); dropped.push(s[i]); i++; } set.add(s[j]); best = Math.max(best, j - i + 1); r.step(ln(C_LS, dropped.length ? 'window.remove' : 'best = Math.max'), `'${s[j]}'${dropped.length ? ` repeats → drop ${dropped.map(c => `'${c}'`).join(', ')}` : ' is new'}. window ${j - i + 1}, best ${best}.`, [A('s', s, { ptr: PT({ i, j }), done: range(i, j), ghost: range(0, i - 1) }), R('window', [...set])], { best }); }
  const r2 = recorder(), last = {}; i = 0; best = 0;
  for (let j = 0; j < s.length; j++) { const prev = last[s[j]] ?? -1; i = Math.max(i, prev + 1); last[s[j]] = j; best = Math.max(best, j - i + 1); r2.step(ln(C_LJ, 'i = Math.max'), `'${s[j]}' last seen at ${prev} → i = ${i}. best ${best}.`, [A('s', s, { ptr: PT({ i, j }), done: range(i, j) })], { i, best }); }
  ANIM['Longest Substring Without Repeating Characters'] = [{ name: 'Set window', code: C_LS, steps: r.steps }, { name: 'Last-index jump', code: C_LJ, steps: r2.steps }];
}

const C_MO = `
for (int j = 0; j < nums.length; j++) {
    if (nums[j] == 0) zeros++;
    while (zeros > k) if (nums[i++] == 0) zeros--;
    best = Math.max(best, j - i + 1);
}`;
const C_MN = `
for (; j < nums.length; j++) {
    if (nums[j] == 0) k--;
    if (k < 0 && nums[i++] == 0) k++;
}
return j - i;`;
{
  const a = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], K = 2, r = recorder(); let i = 0, z = 0, best = 0;
  for (let j = 0; j < a.length; j++) { if (a[j] === 0) z++; const shr = z > K; while (z > K) { if (a[i] === 0) z--; i++; } best = Math.max(best, j - i + 1); r.step(ln(C_MO, shr ? 'while (zeros > k)' : 'best = Math.max'), `j = ${j}${a[j] === 0 ? ' (zero)' : ''}: zeros ${z}${shr ? ', too many → shrink to i = ' + i : ''}. best ${best}.`, [A('nums', a, { ptr: PT({ i, j }), done: range(i, j), warn: range(i, j).filter(q => a[q] === 0) })], { zeros: z, best }); }
  const r2 = recorder(); let k = K, ii = 0, jj = 0;
  for (; jj < a.length; jj++) { if (a[jj] === 0) k--; let slid = false; if (k < 0) { if (a[ii] === 0) k++; ii++; slid = true; } r2.step(ln(C_MN, slid ? 'k++' : 'k--'), `j = ${jj}: k ${k}${slid ? ', window slides (keeps its size)' : ', window grows'}. size ${jj - ii + 1}.`, [A('nums', a, { ptr: PT({ i: ii, j: jj }), done: range(ii, jj) })], { k }); }
  r2.step(ln(C_MN, 'return'), `Final size j − i = <b>${jj - ii}</b>.`, [R('answer', [jj - ii], { done: [0] })]);
  ANIM['Max Consecutive Ones III'] = [{ name: 'Shrinking window', code: C_MO, steps: r.steps }, { name: 'Window that never shrinks', code: C_MN, steps: r2.steps }];
}

const C_ME = `
while (in[nums[j]]) {
    in[nums[i]] = false;
    sum -= nums[i++];
}
in[nums[j]] = true;
sum += nums[j];
best = Math.max(best, sum);`;
{
  const a = [5, 2, 1, 2, 5, 2, 1, 2, 5], r = recorder(), inn = new Set(); let i = 0, sum = 0, best = 0;
  for (let j = 0; j < a.length; j++) { const drop = []; while (inn.has(a[j])) { inn.delete(a[i]); sum -= a[i]; drop.push(a[i]); i++; } inn.add(a[j]); sum += a[j]; best = Math.max(best, sum); r.step(ln(C_ME, drop.length ? 'sum -= nums[i++]' : 'sum += nums[j]'), `${a[j]}${drop.length ? ` repeats → drop ${drop.join(', ')}` : ''}. sum ${sum}, best ${best}.`, [A('nums', a, { ptr: PT({ i, j }), done: range(i, j), ghost: range(0, i - 1) })], { sum, best }); }
  ANIM['Maximum Erasure Value'] = W('Unique window + sum', C_ME, r.steps);
}

const C_KS = `
Arrays.sort(nums);
for (int i = 0; i + k - 1 < nums.length; i++) best = Math.min(best, nums[i + k - 1] - nums[i]);`;
{
  const a = [1, 4, 7, 9], k = 2, r = recorder(); let best = Infinity;
  r.step(ln(C_KS, 'Arrays.sort'), 'Sort [9, 4, 1, 7] → [1, 4, 7, 9].', [A('nums', a)]);
  for (let i = 0; i + k - 1 < a.length; i++) { best = Math.min(best, a[i + k - 1] - a[i]); r.step(ln(C_KS, 'best = Math.min'), `window [${a[i]}, ${a[i + k - 1]}]: spread ${a[i + k - 1] - a[i]}. best ${best}.`, [A('nums', a, { done: range(i, i + k - 1) })], { best }); }
  ANIM['Minimum Difference Between Highest and Lowest of K Scores'] = W('Sort + fixed window', C_KS, r.steps);
}

const C_BA = `
for (int j = i; j < nums.length; j++) {
    if (nums[j] % 2 == 0) even.add(nums[j]);
    else odd.add(nums[j]);
    if (even.size() == odd.size()) best = Math.max(best, j - i + 1);
}`;
{
  const a = [3, 2, 2, 5, 4], r = recorder(); let best = 0;
  for (let i = 0; i < 2; i++) { const ev = new Set(), od = new Set(); for (let j = i; j < a.length; j++) { (a[j] % 2 ? od : ev).add(a[j]); const ok = ev.size === od.size; if (ok) best = Math.max(best, j - i + 1); r.step(ln(C_BA, ok ? 'best = Math.max' : 'else odd.add'), `start ${i}, add ${a[j]}: evens {${[...ev]}}, odds {${[...od]}}${ok ? ' → balanced, length ' + (j - i + 1) : ''}. best ${best}.`, [A('nums', a, { ptr: PT({ i, j }), done: range(i, j) })], { best }); } }
  r.step(ln(C_BA, 'best'), `Other starts cannot beat it. Answer <b>${best}</b>.`, [R('answer', [best], { done: [0] })]);
  ANIM['Longest Balanced Subarray I'] = W('Try every start', C_BA, r.steps);
}

const C_BS = `
for (int j = i; j < s.length(); j++) {
    int c = s.charAt(j) - 'a';
    if (freq[c]++ == 0) distinct++;
    maxFreq = Math.max(maxFreq, freq[c]);
    if (maxFreq * distinct == j - i + 1) best = Math.max(best, j - i + 1);
}`;
{
  const s = 'abbac'.split(''), r = recorder(); let best = 0;
  for (let i = 0; i < 2; i++) { const f = {}; let d = 0, mf = 0; for (let j = i; j < s.length; j++) { if (!f[s[j]]) d++; f[s[j]] = (f[s[j]] || 0) + 1; mf = Math.max(mf, f[s[j]]); const ok = mf * d === j - i + 1; if (ok) best = Math.max(best, j - i + 1); r.step(ln(C_BS, ok ? 'best = Math.max' : 'maxFreq = Math.max'), `start ${i}, add '${s[j]}': maxFreq ${mf} × distinct ${d} ${ok ? '=' : '≠'} length ${j - i + 1}. best ${best}.`, [A('s', s, { ptr: PT({ i, j }), done: range(i, j) })], { maxFreq: mf, distinct: d, best }); } }
  ANIM['Longest Balanced Substring I'] = W('Try every start', C_BS, r.steps);
}

const C_MC = `
int[] u = Arrays.stream(nums).sorted().distinct().toArray();
for (int i = 0; i < u.length; i++) {
    while (j < u.length && u[j] <= u[i] + n - 1) j++;
    keep = Math.max(keep, j - i);
}
return n - keep;`;
{
  const nums = [1, 2, 3, 5, 6, 6, 10], n = 7, u = [1, 2, 3, 5, 6, 10], r = recorder(); let j = 0, keep = 0;
  r.step(ln(C_MC, 'distinct'), `n = 7. Sorted distinct values: [${u}].`, [A('nums', nums), A('u', u)]);
  for (let i = 0; i < u.length; i++) { while (j < u.length && u[j] <= u[i] + n - 1) j++; keep = Math.max(keep, j - i); r.step(ln(C_MC, 'keep = Math.max'), `range [${u[i]}, ${u[i] + n - 1}] holds ${j - i} values. keep ${keep}.`, [A('u', u, { ptr: PT({ i, j: j < u.length ? j : -1 }), done: range(i, j - 1) })], { keep }); }
  r.step(ln(C_MC, 'return'), `Change n − keep = <b>${n - keep}</b> elements.`, [R('answer', [n - keep], { done: [0] })]);
  ANIM['Minimum Number of Operations to Make Array Continuous'] = W('Dedupe + sliding window', C_MC, r.steps);
}

const C_MB = `
for (int j = 0; j < nums.length; j++) {
    while (nums[j] - nums[i] > 2 * k) i++;
    best = Math.max(best, j - i + 1);
}`;
{
  const a = [1, 2, 4, 6], k = 2, r = recorder(); let i = 0, best = 0;
  r.step(1, 'Sort [4, 6, 1, 2] → [1, 2, 4, 6]. Values can meet if max − min ≤ 2k = 4.', [A('nums', a)]);
  for (let j = 0; j < a.length; j++) { while (a[j] - a[i] > 2 * k) i++; best = Math.max(best, j - i + 1); r.step(ln(C_MB, 'best = Math.max'), `window [${a[i]}, ${a[j]}] spread ${a[j] - a[i]} ≤ 4. best ${best}.`, [A('nums', a, { ptr: PT({ i, j }), done: range(i, j) })], { best }); }
  ANIM['Maximum Beauty of an Array After Applying Operation'] = W('Sort + sliding window', C_MB, r.steps);
}

const C_RB = `
for (int j = 0; j < nums.length; j++) {
    while ((long) k * nums[i] < nums[j]) i++;
    keep = Math.max(keep, j - i + 1);
}
return nums.length - keep;`;
{
  const a = [1, 2, 6, 9], k = 3, r = recorder(); let i = 0, keep = 0;
  for (let j = 0; j < a.length; j++) { const moved = k * a[i] < a[j]; while (k * a[i] < a[j]) i++; keep = Math.max(keep, j - i + 1); r.step(ln(C_RB, moved ? 'i++' : 'keep = Math.max'), `max ${a[j]}, min ${a[i]}: ${a[j]} ≤ ${k}·${a[i]} = ${k * a[i]}. keep ${keep}.`, [A('nums (sorted)', a, { ptr: PT({ i, j }), done: range(i, j), ghost: range(0, i - 1) })], { keep }); }
  r.step(ln(C_RB, 'return'), `Remove <b>${a.length - keep}</b>.`, [R('answer', [a.length - keep], { done: [0] })]);
  ANIM['Minimum Removals to Balance Array'] = W('Sort + sliding window', C_RB, r.steps);
}
