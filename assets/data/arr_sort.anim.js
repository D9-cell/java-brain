const W = (name, code, steps) => [{ name, code, steps }];
const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const PT = (o) => { const m = {}; for (const [k, v] of Object.entries(o)) if (v !== undefined && v !== null && v >= 0) m[v] = m[v] ? m[v] + ',' + k : k; return m; };

const C_SA = `
void mergeSort(int[] nums, int[] tmp, int lo, int hi) {
    if (lo >= hi) return;
    int mid = (lo + hi) >>> 1;
    mergeSort(nums, tmp, lo, mid);
    mergeSort(nums, tmp, mid + 1, hi);
    while (i <= mid && j <= hi) tmp[k++] = nums[i] <= nums[j] ? nums[i++] : nums[j++];
    System.arraycopy(tmp, lo, nums, lo, hi - lo + 1);
}`;
const C_SC = `
for (int x : nums) count[x + offset]++;
for (int v = 0; v < count.length; v++)
    while (count[v]-- > 0) nums[k++] = v - offset;`;
{
  const a = [5, 2, 3, 1, 4, 0], r = recorder();
  const ms = (lo, hi) => { if (lo >= hi) return; const mid = (lo + hi) >> 1; ms(lo, mid); ms(mid + 1, hi); const L = a.slice(lo, mid + 1), Rr = a.slice(mid + 1, hi + 1), out = []; let i = 0, j = 0; while (i < L.length && j < Rr.length) out.push(L[i] <= Rr[j] ? L[i++] : Rr[j++]); out.push(...L.slice(i), ...Rr.slice(j)); out.forEach((v, k) => a[lo + k] = v); r.step(ln(C_SA, 'System.arraycopy'), `merge [${L}] and [${Rr}] → [${out}].`, [A('nums', a, { done: range(lo, hi), ghost: [...range(0, lo - 1), ...range(hi + 1, a.length - 1)] })], { lo, hi }); };
  ms(0, a.length - 1);
  const r2 = recorder();
  r2.step(ln(C_SC, 'count[x + offset]++'), 'Count each value (offset shifts negatives to valid indices).', [A('nums', [3, -1, 2, -1]), A('count (−1..3)', [2, 0, 0, 1, 1], {})]);
  r2.step(ln(C_SC, 'nums[k++]'), 'Write values in order: −1, −1, 2, 3.', [A('nums', [-1, -1, 2, 3], { done: range(0, 3) })]);
  ANIM['Sort an Array'] = [{ name: 'Merge sort', code: C_SA, steps: r.steps }, { name: 'Counting sort', code: C_SC, steps: r2.steps }];
}

const C_WS = `
for (int i = 1; i < nums.length; i++) {
    boolean shouldRise = i % 2 == 1;
    if (shouldRise ? nums[i] < nums[i - 1] : nums[i] > nums[i - 1]) {
        swap nums[i] and nums[i - 1];
    }
}`;
{
  const a = [3, 5, 2, 1, 6, 4], r = recorder();
  for (let i = 1; i < a.length; i++) { const rise = i % 2 === 1, bad = rise ? a[i] < a[i - 1] : a[i] > a[i - 1]; if (bad) [a[i], a[i - 1]] = [a[i - 1], a[i]]; r.step(ln(C_WS, bad ? 'swap' : 'boolean shouldRise'), `i = ${i} should ${rise ? 'rise' : 'fall'}: ${bad ? 'wrong → swap' : 'fine'}.`, [A('nums', a, { active: [i - 1, i], done: range(0, i - 2) })]); }
  ANIM['Wiggle Sort'] = W('One pass of swaps', C_WS, r.steps);
}

const C_PS = `
for (int size = arr.length; size > 1; size--) {
    int at = index of max in arr[0..size - 1];
    if (at == size - 1) continue;
    if (at > 0) { flip(arr, at); flips.add(at + 1); }
    flip(arr, size - 1);
    flips.add(size);
}`;
{
  const a = [3, 2, 4, 1], r = recorder(), fl = [], flip = k => { for (let i = 0, j = k; i < j; i++, j--) [a[i], a[j]] = [a[j], a[i]]; };
  for (let size = a.length; size > 1; size--) { let at = 0; for (let i = 1; i < size; i++) if (a[i] > a[at]) at = i; if (at === size - 1) { r.step(ln(C_PS, 'continue'), `max ${a[at]} is already at the bottom of size ${size}.`, [A('arr', a, { done: range(size - 1, a.length - 1) }), R('flips', fl)]); continue; } if (at > 0) { flip(at); fl.push(at + 1); r.step(ln(C_PS, 'flip(arr, at)'), `flip ${at + 1}: max ${a[0]} comes to the top.`, [A('arr', a, { active: [0], done: range(size, a.length - 1) }), R('flips', fl)]); } flip(size - 1); fl.push(size); r.step(ln(C_PS, 'flips.add(size)'), `flip ${size}: ${a[size - 1]} drops into place.`, [A('arr', a, { done: range(size - 1, a.length - 1) }), R('flips', fl)]); }
  ANIM['Pancake Sorting'] = W('Max to top, then down', C_PS, r.steps);
}

const C_LN = `
Arrays.sort(s, (a, b) -> (b + a).compareTo(a + b));
if (s[0].equals("0")) return "0";
return String.join("", s);`;
{
  const r = recorder();
  r.step(ln(C_LN, 'Arrays.sort'), '"3" vs "30": "330" > "303", so "3" goes first.', [R('compare', ['3+30=330', '30+3=303'], { done: [0], bad: [1] })]);
  r.step(ln(C_LN, 'Arrays.sort'), '"34" vs "3": "343" > "334", so "34" goes first. "9" and "5" beat all.', [R('compare', ['34+3=343', '3+34=334'], { done: [0], bad: [1] })]);
  r.step(ln(C_LN, 'String.join'), 'Order: 9, 5, 34, 3, 30 → <b>"9534330"</b>.', [R('sorted', ['9', '5', '34', '3', '30'], { done: range(0, 4) })]);
  ANIM['Largest Number'] = W('Custom comparator', C_LN, r.steps);
}

const C_LP = `
Arrays.sort(nums);
for (int i = nums.length - 1; i >= 2; i--)
    if (nums[i - 2] + nums[i - 1] > nums[i]) return nums[i - 2] + nums[i - 1] + nums[i];
return 0;`;
{
  const a = [1, 2, 3, 4, 10, 20], r = recorder();
  for (let i = a.length - 1; i >= 2; i--) { const ok = a[i - 2] + a[i - 1] > a[i]; r.step(ln(C_LP, ok ? 'return nums[i - 2]' : 'for (int i'), `${a[i - 2]} + ${a[i - 1]} ${ok ? '>' : '≤'} ${a[i]}${ok ? ` → perimeter <b>${a[i - 2] + a[i - 1] + a[i]}</b>` : ' → too long, move down'}.`, [A('nums (sorted)', a, { [ok ? 'done' : 'bad']: [i - 2, i - 1, i] })]); if (ok) break; }
  ANIM['Largest Perimeter Triangle'] = W('Sort + scan from the top', C_LP, r.steps);
}

const C_TM = `
if (n <= 4) return 0;
Arrays.sort(nums);
for (int left = 0; left <= 3; left++) best = Math.min(best, nums[n - 4 + left] - nums[left]);`;
{
  const a = [0, 1, 5, 10, 14], n = 5, r = recorder(); let best = Infinity;
  for (let k = 0; k <= 3; k++) { best = Math.min(best, a[n - 4 + k] - a[k]); r.step(ln(C_TM, 'best = Math.min'), `change ${k} smallest and ${3 - k} largest: spread ${a[n - 4 + k]} − ${a[k]} = ${a[n - 4 + k] - a[k]}. best ${best}.`, [A('nums (sorted)', a, { done: range(k, n - 4 + k), ghost: [...range(0, k - 1), ...range(n - 3 + k, n - 1)] })], { best }); }
  ANIM['Minimum Difference Between Largest and Smallest Value in Three Moves'] = W('Sort + four windows', C_TM, r.steps);
}

const C_MU = `
for (int i = 1; i < nums.length; i++) {
    if (nums[i] <= nums[i - 1]) {
        moves += nums[i - 1] + 1 - nums[i];
        nums[i] = nums[i - 1] + 1;
    }
}`;
const C_MC = `
for (int v = 0; v < count.length - 1; v++) {
    if (count[v] > 1) {
        int extra = count[v] - 1;
        moves += extra;
        count[v + 1] += extra;
    }
}`;
{
  const a = [1, 1, 2, 2, 3, 7], r = recorder(); let mv = 0;
  for (let i = 1; i < a.length; i++) { const raise = a[i] <= a[i - 1]; if (raise) { mv += a[i - 1] + 1 - a[i]; a[i] = a[i - 1] + 1; } r.step(ln(C_MU, raise ? 'moves +=' : 'if (nums[i] <= nums[i - 1])'), `${raise ? `raise to ${a[i]}` : `${a[i]} is already free`}. moves ${mv}.`, [A('nums (sorted)', a, { active: [i], done: range(0, i - 1) })], { moves: mv }); }
  const c = [0, 2, 2, 1, 0, 0, 0, 1, 0], r2 = recorder(); let m2 = 0;
  for (let v = 0; v < c.length - 1; v++) if (c[v] > 1) { const ex = c[v] - 1; m2 += ex; c[v + 1] += ex; r2.step(ln(C_MC, 'count[v + 1] += extra'), `value ${v} has ${ex} extra → carry up to ${v + 1}. moves ${m2}.`, [A('count', c, { active: [v, v + 1] })], { moves: m2 }); }
  ANIM['Minimum Increment to Make Array Unique'] = [{ name: 'Sort + raise', code: C_MU, steps: r.steps }, { name: 'Counting carry', code: C_MC, steps: r2.steps }];
}

const C_PK = `
for (int x : nums) {
    if (x - min > k) {
        groups++;
        min = x;
    }
}`;
{
  const a = [1, 2, 3, 5, 6], k = 2, r = recorder(); let g = 1, mn = a[0];
  a.forEach((x, i) => { const nw = x - mn > k; if (nw) { g++; mn = x; } r.step(ln(C_PK, nw ? 'groups++' : 'if (x - min > k)'), `${x}: ${nw ? `more than ${k} above the group min → new group from ${x}` : `fits (min ${mn})`}. groups ${g}.`, [A('nums (sorted)', a, { active: [i] })], { min: mn, groups: g }); });
  ANIM['Partition Array Such That Maximum Difference Is K'] = W('Sort + greedy groups', C_PK, r.steps);
}

const C_RO = `
for (int i = 1; i < nums.length; i++) {
    if (nums[i] != nums[i - 1]) level++;
    ops += level;
}`;
{
  const a = [1, 1, 2, 2, 3], r = recorder(); let lv = 0, ops = 0;
  for (let i = 1; i < a.length; i++) { if (a[i] !== a[i - 1]) lv++; ops += lv; r.step(ln(C_RO, 'ops += level'), `${a[i]} sits ${lv} level(s) above the minimum → +${lv}. ops ${ops}.`, [A('nums (sorted)', a, { active: [i] })], { level: lv, ops }); }
  ANIM['Reduction Operations to Make the Array Elements Equal'] = W('Sort + levels', C_RO, r.steps);
}

const C_WV = `
Arrays.sort(xs);
for (int i = 1; i < xs.length; i++) best = Math.max(best, xs[i] - xs[i - 1]);`;
{
  const xs = [1, 1, 3, 5, 8, 9], r = recorder(); let best = 0;
  r.step(ln(C_WV, 'Arrays.sort'), 'x coordinates sorted (y is ignored).', [A('xs', xs)]);
  for (let i = 1; i < xs.length; i++) { best = Math.max(best, xs[i] - xs[i - 1]); r.step(ln(C_WV, 'best = Math.max'), `gap ${xs[i - 1]} → ${xs[i]} = ${xs[i] - xs[i - 1]}. best ${best}.`, [A('xs', xs, { active: [i - 1, i] })], { best }); }
  ANIM['Widest Vertical Area Between Two Points Containing No Points'] = W('Sort x + gaps', C_WV, r.steps);
}

const C_MT = `
for (int m = 0; m < 1440; m++) {
    if (!seen[m]) continue;
    if (prev >= 0) best = Math.min(best, m - prev);
    else first = m;
    prev = m;
}
return Math.min(best, first + 1440 - prev);`;
{
  const t = ['23:59', '00:00', '12:30'], mins = [0, 750, 1439], r = recorder();
  r.step(1, 'Minutes: 23:59 → 1439, 00:00 → 0, 12:30 → 750.', [R('times', t), A('marked minutes', mins)]);
  r.step(ln(C_MT, 'best = Math.min'), 'Neighbour gaps: 750 − 0 = 750, 1439 − 750 = 689.', [A('marked minutes', mins, { active: [0, 1, 2] })], { best: 689 });
  r.step(ln(C_MT, 'first + 1440 - prev'), 'Across midnight: 0 + 1440 − 1439 = 1 → <b>1</b>.', [A('marked minutes', mins, { done: [0, 2] })], { best: 1 });
  ANIM['Minimum Time Difference'] = W('Minute buckets', C_MT, r.steps);
}

const C_MGs = `
Arrays.sort(nums);
for (int i = 1; i < nums.length; i++) best = Math.max(best, nums[i] - nums[i - 1]);`;
const C_MG = `
int size = Math.max(1, (hi - lo) / (n - 1));
for (int x : nums) {
    int b = (x - lo) / size;
    bMin[b] = Math.min(bMin[b], x);
    bMax[b] = Math.max(bMax[b], x);
}
for (int b = 0; b < buckets; b++) {
    if (bMin[b] == Integer.MAX_VALUE) continue;
    best = Math.max(best, bMin[b] - prevMax);
    prevMax = bMax[b];
}`;
{
  const s = [1, 3, 6, 9], r1 = recorder();
  r1.step(ln(C_MGs, 'Arrays.sort'), 'Sorted: [1, 3, 6, 9].', [A('nums', s)]);
  r1.step(ln(C_MGs, 'best = Math.max'), 'Gaps 2, 3, 3 → <b>3</b>.', [A('nums', s, { done: [1, 2] })]);
  const a = [1, 15, 3, 9, 14], lo = 1, hi = 15, n = 5, size = Math.max(1, Math.floor((hi - lo) / (n - 1))), nb = Math.floor((hi - lo) / size) + 1, bmin = Array(nb).fill('·'), bmax = Array(nb).fill('·'), r = recorder();
  a.forEach(x => { const b = Math.floor((x - lo) / size); bmin[b] = bmin[b] === '·' ? x : Math.min(bmin[b], x); bmax[b] = bmax[b] === '·' ? x : Math.max(bmax[b], x); });
  r.step(ln(C_MG, 'int size'), `lo 1, hi 15, n 5 → bucket size ${size}, ${nb} buckets.`, [A('nums', a)], { size });
  r.step(ln(C_MG, 'bMax[b] = Math.max'), 'Each bucket keeps only its min and max.', [A('bucket min', bmin), A('bucket max', bmax)]);
  let best = 0, prev = lo; for (let b = 0; b < nb; b++) { if (bmin[b] === '·') continue; const g = bmin[b] - prev; best = Math.max(best, g); r.step(ln(C_MG, 'best = Math.max(best, bMin'), `bucket ${b}: ${bmin[b]} − previous max ${prev} = ${g}. best ${best}.`, [A('bucket min', bmin, { active: [b] }), A('bucket max', bmax)], { best }); prev = bmax[b]; }
  ANIM['Maximum Gap'] = [{ name: 'Sort + scan', code: C_MGs, steps: r1.steps }, { name: 'Pigeonhole buckets', code: C_MG, steps: r.steps }];
}

const C_CS = `
while (i <= mid && j <= hi) {
    if (nums[idx[j]] < nums[idx[i]]) {
        movedRight++;
        tmp[k++] = idx[j++];
    } else {
        count[idx[i]] += movedRight;
        tmp[k++] = idx[i++];
    }
}
while (i <= mid) {
    count[idx[i]] += movedRight;
    tmp[k++] = idx[i++];
}`;
{
  const nums = [5, 2, 6, 1], idx = [0, 1, 2, 3], cnt = [0, 0, 0, 0], r = recorder();
  const sc = (lo, hi) => { if (lo >= hi) return; const mid = (lo + hi) >> 1; sc(lo, mid); sc(mid + 1, hi); let i = lo, j = mid + 1, mr = 0; const out = []; while (i <= mid && j <= hi) { if (nums[idx[j]] < nums[idx[i]]) { mr++; out.push(idx[j++]); } else { cnt[idx[i]] += mr; out.push(idx[i++]); } } while (i <= mid) { cnt[idx[i]] += mr; out.push(idx[i++]); } while (j <= hi) out.push(idx[j++]); out.forEach((v, k) => idx[lo + k] = v); r.step(ln(C_CS, 'count[idx[i]] += movedRight', 2), `merge [${lo}..${mid}] with [${mid + 1}..${hi}]: values now ${idx.slice(lo, hi + 1).map(q => nums[q])}. counts [${cnt}].`, [A('values by sorted index', idx.map(q => nums[q]), { done: range(lo, hi) }), A('count (original order)', cnt)]); };
  sc(0, 3);
  r.step(ln(C_CS, 'movedRight++'), `Answer <b>[${cnt}]</b>: 5 has 2 and 1 after it, 2 has 1, 6 has 1.`, [A('nums', nums), A('count', cnt, { done: range(0, 3) })]);
  ANIM['Count of Smaller Numbers After Self'] = W('Merge sort on indices', C_CS, r.steps);
}
