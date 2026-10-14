const W = (name, code, steps) => [{ name, code, steps }];
const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const HP = (name, arr) => R(name, [...arr].sort((a, b) => (Array.isArray(a) ? a[0] - b[0] || a[1] - b[1] : a - b)));

const C_MR = `
Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
for (int i = 1; i < intervals.length; i++)
    if (intervals[i][0] < intervals[i - 1][1]) return false;
return true;`;
{
  const iv = [[0, 30], [5, 10], [15, 20]], r = recorder();
  r.step(ln(C_MR, 'Arrays.sort'), 'Sorted by start.', [R('meetings', iv)]);
  r.step(ln(C_MR, 'return false'), '[5,10] starts at 5 < 30, the end of [0,30] → <b>false</b>.', [R('meetings', iv, { bad: [0, 1] })]);
  ANIM['Meeting Rooms'] = W('Sort + neighbour check', C_MR, r.steps);
}

const C_MC = `
Map.Entry<Integer, Integer> before = booked.floorEntry(start);
Map.Entry<Integer, Integer> after = booked.ceilingEntry(start);
if (before != null && before.getValue() > start) return false;
if (after != null && after.getKey() < end) return false;
booked.put(start, end);
return true;`;
{
  const r = recorder(), bk = [];
  for (const [s, e] of [[10, 20], [15, 25], [20, 30], [5, 10], [8, 12]]) { const sorted = [...bk].sort((a, b) => a[0] - b[0]); const before = sorted.filter(b => b[0] <= s).pop(), after = sorted.find(b => b[0] >= s); let line, say; if (before && before[1] > s) { line = 'before.getValue() > start'; say = `[${s}, ${e}): the booking before, [${before}), ends after ${s} → false`; } else if (after && after[0] < e) { line = 'after.getKey() < end'; say = `[${s}, ${e}): the booking after, [${after}), starts before ${e} → false`; } else { bk.push([s, e]); line = 'booked.put'; say = `[${s}, ${e}) fits between its neighbours → true`; } r.step(ln(C_MC, line), say + '.', [HP('booked', bk)]); }
  ANIM['My Calendar I'] = W('TreeMap neighbours', C_MC, r.steps);
}

const C_FR = `
for (int i = 0; i < intervals.length; i++) startIndex.put(intervals[i][0], i);
for (int i = 0; i < intervals.length; i++) {
    Map.Entry<Integer, Integer> e = startIndex.ceilingEntry(intervals[i][1]);
    result[i] = e == null ? -1 : e.getValue();
}`;
{
  const iv = [[3, 4], [2, 3], [1, 2]], r = recorder(), res = Array(3).fill('·');
  r.step(ln(C_FR, 'startIndex.put'), 'Starts → index: 1→2, 2→1, 3→0.', [R('intervals', iv), R('starts', ['1:2', '2:1', '3:0'])]);
  iv.forEach((q, i) => { const j = iv.map(x => x[0]).filter(s => s >= q[1]).sort((a, b) => a - b)[0]; const idx = j === undefined ? -1 : iv.findIndex(x => x[0] === j); res[i] = idx; r.step(ln(C_FR, 'ceilingEntry'), `[${q}]: smallest start ≥ ${q[1]} is ${j ?? 'none'} → ${idx}.`, [R('intervals', iv, { active: [i], done: idx >= 0 ? [idx] : [] }), A('result', res)]); });
  ANIM['Find Right Interval'] = W('TreeMap ceiling', C_FR, r.steps);
}

const C_SI = `
for (int[] in : intervals) {
    if (in[0] > p2) {
        size += 2;
        p1 = in[1] - 1;
        p2 = in[1];
    } else if (in[0] > p1) {
        size++;
        p1 = p2;
        p2 = in[1];
    }
}`;
{
  const iv = [[1, 3], [1, 4], [2, 5], [3, 5]].sort((a, b) => a[1] - b[1] || b[0] - a[0]), r = recorder(); let size = 0, p1 = -1, p2 = -1;
  iv.forEach((q, k) => { let line, say; if (q[0] > p2) { size += 2; p1 = q[1] - 1; p2 = q[1]; line = 'size += 2'; say = `[${q}] holds no chosen point → add ${p1} and ${p2}`; } else if (q[0] > p1) { size++; p1 = p2; p2 = q[1]; line = 'size++'; say = `[${q}] holds only ${p1} → add ${p2}`; } else { line = 'else if (in[0] > p1)'; say = `[${q}] already holds ${p1} and ${p2}`; } r.step(ln(C_SI, line), say + `. size ${size}.`, [R('intervals (by end)', iv, { active: [k], done: range(0, k - 1) })], { p1, p2, size }); });
  ANIM['Set Intersection Size At Least Two'] = W('Greedy right points', C_SI, r.steps);
}

const C_DG = `
for (int[] in : intervals) {
    if (!ends.isEmpty() && ends.peek() < in[0]) ends.poll();
    ends.add(in[1]);
}
return ends.size();`;
const C_DS = `
for (int[] in : intervals) {
    diff[in[0]]++;
    diff[in[1] + 1]--;
}
for (int d : diff) best = Math.max(best, cur += d);`;
{
  const iv = [[1, 5], [1, 10], [2, 3], [5, 10], [6, 8]], r = recorder(), h = [];
  iv.forEach((q, k) => { let reuse = false; if (h.length && Math.min(...h) < q[0]) { h.splice(h.indexOf(Math.min(...h)), 1); reuse = true; } h.push(q[1]); r.step(ln(C_DG, reuse ? 'ends.poll' : 'ends.add'), `[${q}]: ${reuse ? 'a group ended before ' + q[0] + ' → reuse it' : 'every group is still busy → new group'}. groups ${h.length}.`, [R('intervals', iv, { active: [k], done: range(0, k - 1) }), HP('group ends (heap)', h)], { groups: h.length }); });
  const r2 = recorder(), diff = Array(12).fill(0); iv.forEach(q => { diff[q[0]]++; diff[q[1] + 1]--; });
  r2.step(ln(C_DS, 'diff[in[1] + 1]--'), '+1 at each left, −1 after each right.', [A('diff', diff)]);
  let cur = 0; const run = diff.map(d => (cur += d)); r2.step(ln(C_DS, 'best = Math.max'), `Running sum peaks at <b>${Math.max(...run)}</b> (days 2–3 and 6–8).`, [A('overlap', run, { done: run.map((v, i) => v === 3 ? i : -1).filter(i => i >= 0) })]);
  ANIM['Divide Intervals Into Minimum Number of Groups'] = [{ name: 'Min-heap of ends', code: C_DG, steps: r.steps }, { name: 'Line sweep', code: C_DS, steps: r2.steps }];
}

const C_M3 = `
while (!busy.isEmpty() && busy.peek()[0] <= m[0]) free.add((int) busy.poll()[1]);
if (!free.isEmpty()) {
    int room = free.poll();
    busy.add(new long[]{m[1], room});
    count[room]++;
} else {
    long[] next = busy.poll();
    busy.add(new long[]{next[0] + m[1] - m[0], next[1]});
    count[(int) next[1]]++;
}`;
{
  const ms = [[0, 10], [1, 5], [2, 7], [3, 4]], n = 2, r = recorder(); let free = [0, 1], busy = []; const cnt = [0, 0];
  ms.forEach((m, k) => { busy.sort((a, b) => a[0] - b[0] || a[1] - b[1]); while (busy.length && busy[0][0] <= m[0]) free.push(busy.shift()[1]); free.sort((a, b) => a - b); let say, line; if (free.length) { const room = free.shift(); busy.push([m[1], room]); cnt[room]++; say = `[${m}] → free room ${room}`; line = 'int room = free.poll()'; } else { busy.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const nx = busy.shift(); busy.push([nx[0] + m[1] - m[0], nx[1]]); cnt[nx[1]]++; say = `[${m}]: no room free → wait for room ${nx[1]} (free at ${nx[0]}), runs until ${nx[0] + m[1] - m[0]}`; line = 'next[0] + m[1] - m[0]'; } r.step(ln(C_M3, line), say + '.', [R('meetings', ms, { active: [k], done: range(0, k - 1) }), R('free rooms', free), HP('busy [end, room]', busy), A('count', cnt)]); });
  r.step(ln(C_M3, 'count[(int) next[1]]++'), `Counts [${cnt}] → room <b>${cnt.indexOf(Math.max(...cnt))}</b>.`, [A('count', cnt, { done: [cnt.indexOf(Math.max(...cnt))] })]);
  ANIM['Meeting Rooms III'] = W('Free heap + busy heap', C_M3, r.steps);
}

const C_CH = `
for (int[] t : times) {
    while (!leaving.isEmpty() && leaving.peek()[0] <= t[0]) free.add(leaving.poll()[1]);
    int chair = free.isEmpty() ? nextChair++ : free.poll();
    if (t[0] == targetArrival) return chair;
    leaving.add(new int[]{t[1], chair});
}`;
{
  const ts = [[1, 4], [2, 3], [4, 6]], r = recorder(); let free = [], leaving = [], next = 0;
  for (const [k, t] of ts.entries()) { leaving.sort((a, b) => a[0] - b[0]); while (leaving.length && leaving[0][0] <= t[0]) free.push(leaving.shift()[1]); free.sort((a, b) => a - b); const chair = free.length ? free.shift() : next++; if (k === 2) { r.step(ln(C_CH, 'return chair'), `Target friend arrives at ${t[0]} → chair <b>${chair}</b>.`, [R('free chairs', free), HP('leaving [time, chair]', leaving)]); break; } leaving.push([t[1], chair]); r.step(ln(C_CH, 'int chair'), `friend arriving at ${t[0]} takes chair ${chair}.`, [R('times', ts, { active: [k] }), R('free chairs', free), HP('leaving [time, chair]', leaving)]); }
  ANIM['The Number of the Smallest Unoccupied Chair'] = W('Free heap + leaving heap', C_CH, r.steps);
}

const C_ME = `
for (int day = 1; day <= lastDay; day++) {
    while (i < n && events[i][0] == day) ends.add(events[i++][1]);
    while (!ends.isEmpty() && ends.peek() < day) ends.poll();
    if (!ends.isEmpty()) {
        ends.poll();
        attended++;
    }
}`;
{
  const ev = [[1, 2], [1, 2], [2, 3], [3, 4]], r = recorder(), h = []; let i = 0, att = 0;
  for (let d = 1; d <= 4; d++) { while (i < ev.length && ev[i][0] === d) h.push(ev[i++][1]); h.sort((a, b) => a - b); while (h.length && h[0] < d) h.shift(); let took = null; if (h.length) { took = h.shift(); att++; } r.step(ln(C_ME, took !== null ? 'attended++' : 'ends.poll();'), `day ${d}: ${took !== null ? 'attend the event ending on day ' + took : 'nothing open'}. attended ${att}.`, [R('events', ev, { done: range(0, i - 1) }), HP('open ends (heap)', h)], { day: d, attended: att }); }
  ANIM['Maximum Number of Events That Can Be Attended'] = W('Day sweep + min-heap', C_ME, r.steps);
}

const C_E2 = `
for (int i = 0; i < n; i++) next[i] = firstStartAfter(events, events[i][1]);
for (int i = n - 1; i >= 0; i--)
    for (int j = 1; j <= k; j++)
        dp[i][j] = Math.max(dp[i + 1][j], events[i][2] + dp[next[i]][j - 1]);`;
{
  const ev = [[1, 2, 4], [2, 3, 1], [3, 4, 3]], k = 2, n = 3, nx = ev.map(e => { const j = ev.findIndex(f => f[0] > e[1]); return j < 0 ? n : j; }), r = recorder();
  const dp = Array.from({ length: n + 1 }, () => Array(k + 1).fill(0));
  r.step(ln(C_E2, 'firstStartAfter'), `next = [${nx}] (first event starting after each end; 3 = none).`, [R('events [s,e,v]', ev), A('next', nx)]);
  for (let i = n - 1; i >= 0; i--) { for (let j = 1; j <= k; j++) dp[i][j] = Math.max(dp[i + 1][j], ev[i][2] + dp[nx[i]][j - 1]); r.step(ln(C_E2, 'dp[i][j] = Math.max'), `event ${i} (value ${ev[i][2]}): skip → ${dp[i + 1][k]}, take → ${ev[i][2]} + dp[${nx[i]}][${k - 1}] = ${ev[i][2] + dp[nx[i]][k - 1]}.`, [grid('dp[i][j]', dp, { cls: (rr, c) => rr === i && c > 0 ? 'active' : '' })]); }
  r.step(ln(C_E2, 'dp[i][j] = Math.max'), `dp[0][2] = <b>${dp[0][2]}</b> (events 0 and 2).`, [grid('dp[i][j]', dp, { cls: (rr, c) => rr === 0 && c === 2 ? 'done' : '' })]);
  ANIM['Maximum Number of Events That Can Be Attended II'] = W('DP + binary search', C_E2, r.steps);
}

const C_TB = `
for (int i = n - 1; i >= 0; i--) bestFrom[i] = Math.max(bestFrom[i + 1], events[i][2]);
for (int[] e : events) {
    int lo = first index with events[lo][0] > e[1];
    best = Math.max(best, e[2] + bestFrom[lo]);
}`;
{
  const ev = [[1, 3, 2], [2, 4, 3], [4, 5, 2]], n = 3, bf = Array(n + 1).fill(0); for (let i = n - 1; i >= 0; i--) bf[i] = Math.max(bf[i + 1], ev[i][2]);
  const r = recorder(); let best = 0;
  r.step(ln(C_TB, 'bestFrom[i] ='), `Suffix max of values: [${bf}].`, [R('events [s,e,v]', ev), A('bestFrom', bf)]);
  ev.forEach((e, k) => { let lo = ev.findIndex(f => f[0] > e[1]); if (lo < 0) lo = n; best = Math.max(best, e[2] + bf[lo]); r.step(ln(C_TB, 'best = Math.max'), `[${e}]: first start after ${e[1]} is index ${lo} → ${e[2]} + ${bf[lo]}. best ${best}.`, [R('events [s,e,v]', ev, { active: [k], done: lo < n ? range(lo, n - 1) : [] }), A('bestFrom', bf, { active: [lo] })], { best }); });
  ANIM['Two Best Non-Overlapping Events'] = W('Sort + suffix max + binary search', C_TB, r.steps);
}

const C_LW = `
int first = Integer.MAX_VALUE;
for (int i = 0; i < start1.length; i++) first = Math.min(first, start1[i] + dur1[i]);
int best = Integer.MAX_VALUE;
for (int j = 0; j < start2.length; j++) best = Math.min(best, Math.max(first, start2[j]) + dur2[j]);`;
{
  const ls = [2, 8], ld = [4, 1], ws = [6], wd = [3], r = recorder();
  r.step(ln(C_LW, 'first = Math.min'), 'Land first: land rides end at 6 and 9 → first = 6.', [A('land start', ls), A('land duration', ld)], { first: 6 });
  r.step(ln(C_LW, 'best = Math.min'), 'Water ride opens at 6: max(6, 6) + 3 = 9.', [A('water start', ws), A('water duration', wd)], { best: 9 });
  r.step(ln(C_LW, 'first = Math.min'), 'Water first: ends at 9. Then land: max(9, 2) + 4 = 13, max(9, 8) + 1 = 10 → 10.', [A('land start', ls), A('water start', ws)], { best: 10 });
  r.step(ln(C_LW, 'best = Math.min'), 'Answer min(9, 10) = <b>9</b>.', [R('answer', [9], { done: [0] })]);
  ANIM['Earliest Finish Time for Land and Water Rides'] = W('Greedy both orders', C_LW, r.steps);
}
