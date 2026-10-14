const W = (name, code, steps) => [{ name, code, steps }];
const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const PT = (o) => { const m = {}; for (const [k, v] of Object.entries(o)) if (v !== undefined && v !== null && v >= 0) m[v] = m[v] ? m[v] + ',' + k : k; return m; };

const C_MI = `
Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
for (int[] cur : intervals) {
    if (!merged.isEmpty() && cur[0] <= merged.get(merged.size() - 1)[1])
        merged.get(merged.size() - 1)[1] = Math.max(merged.get(merged.size() - 1)[1], cur[1]);
    else merged.add(new int[]{cur[0], cur[1]});
}`;
{
  const iv = [[1, 3], [2, 6], [8, 10], [9, 9], [15, 18]], r = recorder(), m = [];
  r.step(ln(C_MI, 'Arrays.sort'), 'Sorted by start.', [R('intervals', iv), R('merged', m)]);
  iv.forEach((c, k) => { const ov = m.length && c[0] <= m[m.length - 1][1]; if (ov) m[m.length - 1][1] = Math.max(m[m.length - 1][1], c[1]); else m.push([...c]); r.step(ln(C_MI, ov ? 'Math.max' : 'merged.add'), `[${c}]: ${ov ? 'starts inside the last block → stretch to ' + m[m.length - 1][1] : 'starts after the last block → new block'}.`, [R('intervals', iv, { active: [k], done: range(0, k - 1) }), R('merged', m, { active: [m.length - 1] })]); });
  ANIM['Merge Intervals'] = W('Sort + merge', C_MI, r.steps);
}

const C_II = `
while (i < n && intervals[i][1] < start) result.add(intervals[i++]);
while (i < n && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0]);
    end = Math.max(end, intervals[i][1]);
    i++;
}
result.add(new int[]{start, end});
while (i < n) result.add(intervals[i++]);`;
{
  const iv = [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], r = recorder(), res = []; let s = 4, e = 8, i = 0;
  while (i < iv.length && iv[i][1] < s) { res.push(iv[i]); r.step(ln(C_II, 'intervals[i][1] < start'), `[${iv[i]}] ends before 4 → copy.`, [R('intervals', iv, { active: [i] }), R('new', [[s, e]]), R('result', res)]); i++; }
  while (i < iv.length && iv[i][0] <= e) { s = Math.min(s, iv[i][0]); e = Math.max(e, iv[i][1]); r.step(ln(C_II, 'end = Math.max'), `[${iv[i]}] overlaps → new becomes [${s}, ${e}].`, [R('intervals', iv, { warn: [i] }), R('new', [[s, e]], { active: [0] }), R('result', res)]); i++; }
  res.push([s, e]); r.step(ln(C_II, 'result.add(new int[]'), `Place [${s}, ${e}].`, [R('result', res, { active: [res.length - 1] })]);
  while (i < iv.length) res.push(iv[i++]);
  r.step(ln(C_II, 'while (i < n) result.add'), 'Copy the rest.', [R('result', res, { done: range(0, res.length - 1) })]);
  ANIM['Insert Interval'] = W('Three-phase pass', C_II, r.steps);
}

const C_IL = `
int lo = Math.max(first[i][0], second[j][0]);
int hi = Math.min(first[i][1], second[j][1]);
if (lo <= hi) result.add(new int[]{lo, hi});
if (first[i][1] < second[j][1]) i++;
else j++;`;
{
  const A1 = [[0, 2], [5, 10], [13, 23], [24, 25]], B1 = [[1, 5], [8, 12], [15, 24], [25, 26]], r = recorder(), res = []; let i = 0, j = 0;
  while (i < A1.length && j < B1.length) { const lo = Math.max(A1[i][0], B1[j][0]), hi = Math.min(A1[i][1], B1[j][1]); if (lo <= hi) res.push([lo, hi]); const adv = A1[i][1] < B1[j][1] ? 'i' : 'j'; r.step(ln(C_IL, lo <= hi ? 'result.add' : 'int hi'), `[${A1[i]}] ∩ [${B1[j]}] = ${lo <= hi ? `[${lo}, ${hi}]` : 'empty'}. Advance ${adv} (ends first).`, [R('first', A1, { active: [i] }), R('second', B1, { active: [j] }), R('result', res)]); if (adv === 'i') i++; else j++; }
  ANIM['Interval List Intersections'] = W('Two pointers', C_IL, r.steps);
}

const C_RC = `
Arrays.sort(intervals, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(b[1], a[1]));
for (int[] in : intervals) {
    if (in[1] > maxEnd) {
        kept++;
        maxEnd = in[1];
    }
}`;
{
  const iv = [[1, 4], [2, 8], [3, 6], [3, 4]], r = recorder(); let kept = 0, mx = 0;
  r.step(ln(C_RC, 'Arrays.sort'), 'Start up, end down: [1,4] [2,8] [3,6] [3,4].', [R('intervals', iv)]);
  iv.forEach((c, k) => { const keep = c[1] > mx; if (keep) { kept++; mx = c[1]; } r.step(ln(C_RC, keep ? 'kept++' : 'if (in[1] > maxEnd)'), `[${c}]: end ${c[1]} ${keep ? '> maxEnd → keep' : '≤ maxEnd → covered'}. kept ${kept}.`, [R('intervals', iv, keep ? { done: [k] } : { bad: [k] })], { maxEnd: mx, kept }); });
  ANIM['Remove Covered Intervals'] = W('Sort + furthest end', C_RC, r.steps);
}

const C_CD = `
for (int[] m : meetings) {
    if (m[0] > end + 1) free += m[0] - end - 1;
    end = Math.max(end, m[1]);
}
return free + days - end;`;
{
  const ms = [[1, 3], [5, 7], [9, 10]], days = 10, r = recorder(); let free = 0, end = 0;
  ms.forEach((m, k) => { const g = m[0] > end + 1 ? m[0] - end - 1 : 0; free += g; end = Math.max(end, m[1]); r.step(ln(C_CD, g ? 'free +=' : 'end = Math.max'), `[${m}]: ${g ? `gap of ${g} day(s) before it` : 'no gap'}. end ${end}, free ${free}.`, [R('meetings (sorted)', ms, { active: [k], done: range(0, k - 1) })], { end, free }); });
  r.step(ln(C_CD, 'return'), `Tail ${days} − ${end} = ${days - end}. Answer <b>${free + days - end}</b>.`, [R('answer', [free + days - end], { done: [0] })]);
  ANIM['Count Days Without Meetings'] = W('Sort + furthest end', C_CD, r.steps);
}

const C_GC = `
Arrays.sort(spans, (a, b) -> Integer.compare(a[0], b[0]));
for (int[] s : spans) {
    if (s[0] >= end) groups++;
    end = Math.max(end, s[1]);
}
return groups >= 3;`;
{
  const rects = [[1, 0, 5, 2], [0, 2, 2, 4], [3, 2, 5, 3], [0, 4, 4, 5]], r = recorder();
  const xs = rects.map(q => [q[0], q[2]]).sort((a, b) => a[0] - b[0]), ys = rects.map(q => [q[1], q[3]]).sort((a, b) => a[0] - b[0]);
  let g = 0, end = -1; xs.forEach((s, k) => { if (s[0] >= end) g++; end = Math.max(end, s[1]); }); r.step(ln(C_GC, 'return groups'), `x spans [${xs.map(s => '[' + s + ']').join(' ')}] all overlap → ${g} group. No vertical cuts.`, [R('x spans', xs, { warn: range(0, 3) })], { groups: g });
  g = 0; end = -1; ys.forEach((s, k) => { const nw = s[0] >= end; if (nw) g++; end = Math.max(end, s[1]); r.step(ln(C_GC, nw ? 'groups++' : 'end = Math.max'), `y span [${s}]: ${nw ? 'starts at or after the previous end → new group' : 'overlaps the current group'}. groups ${g}.`, [R('y spans', ys, { active: [k], done: range(0, k - 1) })], { groups: g }); });
  r.step(ln(C_GC, 'return groups'), `${g} groups on y → cuts at y = 2 and y = 4. <b>true</b>.`, [R('answer', ['true'], { done: [0] })]);
  ANIM['Check if Grid can be Cut into Sections'] = W('Merge projections', C_GC, r.steps);
}

const C_SR = `
for (int i = 0; i < nums.length; i++) {
    int start = nums[i];
    while (i + 1 < nums.length && nums[i + 1] == nums[i] + 1) i++;
    result.add(start == nums[i] ? String.valueOf(start) : start + "->" + nums[i]);
}`;
{
  const a = [0, 1, 2, 4, 5, 7], r = recorder(), res = [];
  for (let i = 0; i < a.length; i++) { const st = i; while (i + 1 < a.length && a[i + 1] === a[i] + 1) i++; res.push(a[st] === a[i] ? '' + a[st] : `${a[st]}->${a[i]}`); r.step(ln(C_SR, 'result.add'), `run ${a[st]}..${a[i]} → "${res[res.length - 1]}".`, [A('nums', a, { done: range(st, i) }), R('ranges', res)]); }
  ANIM['Summary Ranges'] = W('Walk the runs', C_SR, r.steps);
}

const C_DS = `
Map.Entry<Integer, Integer> left = map.floorEntry(value);
if (left != null && left.getValue() >= value) return;
int start = value, end = value;
if (left != null && left.getValue() == value - 1) {
    start = left.getKey();
    map.remove(start);
}
Integer right = map.get(value + 1);
if (right != null) {
    end = right;
    map.remove(value + 1);
}
map.put(start, end);`;
{
  const r = recorder(), m = new Map(), show = () => R('intervals', [...m.entries()].sort((a, b) => a[0] - b[0]).map(([s, e]) => [s, e]));
  for (const v of [1, 3, 7, 2, 6]) { const keys = [...m.keys()].filter(k => k <= v).sort((a, b) => b - a); const lk = keys[0]; let s = v, e = v, say; if (lk !== undefined && m.get(lk) >= v) { say = `${v} is already inside`; r.step(ln(C_DS, 'return;'), say + '.', [show()]); continue; } const parts = []; if (lk !== undefined && m.get(lk) === v - 1) { s = lk; m.delete(lk); parts.push(`joins [${lk}, ${v - 1}] on the left`); } if (m.has(v + 1)) { e = m.get(v + 1); m.delete(v + 1); parts.push(`joins [${v + 1}, ${e}] on the right`); } m.set(s, e); r.step(ln(C_DS, parts.length ? (parts[parts.length - 1].includes('right') ? 'end = right' : 'start = left.getKey()') : 'map.put'), `add ${v}: ${parts.join(' and ') || 'new interval'} → [${s}, ${e}].`, [show()]); }
  ANIM['Data Stream as Disjoint Intervals'] = W('TreeMap of intervals', C_DS, r.steps);
}

const C_MS = `
int lo = Math.max(slots1[i][0], slots2[j][0]);
int hi = Math.min(slots1[i][1], slots2[j][1]);
if (hi - lo >= duration) return List.of(lo, lo + duration);
if (slots1[i][1] < slots2[j][1]) i++;
else j++;`;
{
  const s1 = [[10, 50], [60, 120], [140, 210]], s2 = [[0, 15], [60, 70]], d = 8, r = recorder(); let i = 0, j = 0;
  while (i < s1.length && j < s2.length) { const lo = Math.max(s1[i][0], s2[j][0]), hi = Math.min(s1[i][1], s2[j][1]); if (hi - lo >= d) { r.step(ln(C_MS, 'return List.of'), `overlap [${lo}, ${hi}] has ${hi - lo} ≥ ${d} → <b>[${lo}, ${lo + d}]</b>.`, [R('slots1', s1, { done: [i] }), R('slots2', s2, { done: [j] })]); break; } r.step(ln(C_MS, s1[i][1] < s2[j][1] ? 'i++' : 'j++'), `overlap ${lo <= hi ? `[${lo}, ${hi}] is only ${hi - lo}` : 'is empty'}. Advance the slot ending first.`, [R('slots1', s1, { active: [i] }), R('slots2', s2, { active: [j] })]); if (s1[i][1] < s2[j][1]) i++; else j++; }
  ANIM['Meeting Scheduler'] = W('Sort + two pointers', C_MS, r.steps);
}

const C_SA = `
for (int i = 1; i < n; i++) bad[i] = bad[i - 1] + (nums[i] % 2 == nums[i - 1] % 2 ? 1 : 0);
for (int q = 0; q < queries.length; q++) result[q] = bad[queries[q][1]] == bad[queries[q][0]];`;
const C_SB = `
for (int i = n - 2; i >= 0; i--) reach[i] = nums[i] % 2 != nums[i + 1] % 2 ? reach[i + 1] : i;
for (int q = 0; q < queries.length; q++) result[q] = reach[queries[q][0]] >= queries[q][1];`;
{
  const a = [4, 3, 1, 6], n = 4, bad = [0]; for (let i = 1; i < n; i++) bad[i] = bad[i - 1] + (a[i] % 2 === a[i - 1] % 2 ? 1 : 0);
  const r = recorder();
  r.step(ln(C_SA, 'bad[i] ='), '3 and 1 are both odd → a bad joint at index 2.', [A('nums', a, { bad: [1, 2] }), A('bad prefix', bad)]);
  for (const [l, rr] of [[0, 2], [2, 3], [0, 1]]) { const ok = bad[rr] === bad[l]; r.step(ln(C_SA, 'result[q]'), `[${l}, ${rr}]: bad[${rr}] − bad[${l}] = ${bad[rr] - bad[l]} → ${ok}.`, [A('nums', a, { [ok ? 'done' : 'bad']: range(l, rr) }), A('bad prefix', bad, { active: [l, rr] })]); }
  const reach = Array(n); reach[n - 1] = n - 1; for (let i = n - 2; i >= 0; i--) reach[i] = a[i] % 2 !== a[i + 1] % 2 ? reach[i + 1] : i;
  const r2 = recorder();
  r2.step(ln(C_SB, 'reach[i] ='), `Each start's run reaches: [${reach}].`, [A('nums', a), A('reach', reach)]);
  r2.step(ln(C_SB, 'result[q]'), 'Query [0, 2]: reach[0] = 1 < 2 → false. Query [2, 3]: reach[2] = 3 → true.', [A('reach', reach, { active: [0, 2] })]);
  ANIM['Special Array II'] = [{ name: 'Prefix count of bad joints', code: C_SA, steps: r.steps }, { name: 'Run reach', code: C_SB, steps: r2.steps }];
}

const C_ZO = `
for (long lo = 1, s = 1; lo <= r; lo *= 4, s++) {
    long hi = lo * 4 - 1;
    long a = Math.max(lo, l), b = Math.min(hi, r);
    if (a <= b) sum += (b - a + 1) * s;
}`;
{
  const l = 2, rr = 20, r = recorder(); let sum = 0;
  for (let lo = 1, s = 1; lo <= rr; lo *= 4, s++) { const hi = lo * 4 - 1, a = Math.max(lo, l), b = Math.min(hi, rr); if (a <= b) sum += (b - a + 1) * s; r.step(ln(C_ZO, 'sum +='), `band [${lo}, ${hi}] needs ${s} step(s); [${l}, ${rr}] has ${a <= b ? b - a + 1 : 0} numbers there. steps ${sum}.`, [R('bands', [[1, 3], [4, 15], [16, 63]], { active: [s - 1] })], { steps: sum }); }
  r.step(1, `Two steps per operation → (${sum} + 1) / 2 = <b>${Math.floor((sum + 1) / 2)}</b> operations.`, [R('answer', [Math.floor((sum + 1) / 2)], { done: [0] })]);
  ANIM['Minimum Operations to Make Array Elements Zero'] = W('Power-of-four bands', C_ZO, r.steps);
}
