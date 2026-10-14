const W = (name, code, steps) => [{ name, code, steps }];
const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const PT = (o) => { const m = {}; for (const [k, v] of Object.entries(o)) if (v !== undefined && v !== null && v >= 0) m[v] = m[v] ? m[v] + ',' + k : k; return m; };
const MP = (name, m) => R(name, Object.entries(m).map(([k, v]) => `${k}:${v}`));

const C_2S = `
for (int i = 0; i < nums.length; i++) {
    Integer j = seen.get(target - nums[i]);
    if (j != null) return new int[]{j, i};
    seen.put(nums[i], i);
}`;
{
  const a = [3, 8, 11, 2, 7], t = 9, r = recorder(), seen = {};
  for (let i = 0; i < a.length; i++) {
    const need = t - a[i];
    if (seen[need] !== undefined) { r.step(ln(C_2S, 'return'), `${a[i]} needs ${need}, seen at index ${seen[need]} → <b>[${seen[need]}, ${i}]</b>.`, [A('nums', a, { active: [i], done: [seen[need]] }), MP('seen value:index', seen)]); break; }
    r.step(ln(C_2S, 'seen.get'), `${a[i]} needs ${need}: not seen yet.`, [A('nums', a, { active: [i] }), MP('seen value:index', seen)], { need });
    seen[a[i]] = i;
    r.step(ln(C_2S, 'seen.put'), `Store ${a[i]} → ${i}.`, [A('nums', a, { active: [i] }), MP('seen value:index', seen)]);
  }
  ANIM['Two Sum'] = W('One-pass hash map', C_2S, r.steps);
}

const C_2P = `
while (i < j) {
    int sum = numbers[i] + numbers[j];
    if (sum == target) return new int[]{i + 1, j + 1};
    if (sum < target) i++;
    else j--;
}`;
{
  const a = [1, 3, 4, 6, 8, 11], t = 10, r = recorder(); let i = 0, j = a.length - 1;
  while (i < j) {
    const s = a[i] + a[j];
    if (s === t) { r.step(ln(C_2P, 'return'), `${a[i]} + ${a[j]} = ${t} → <b>[${i + 1}, ${j + 1}]</b>.`, [A('numbers', a, { ptr: PT({ i, j }), done: [i, j] })], { sum: s }); break; }
    r.step(ln(C_2P, s < t ? 'i++' : 'j--'), `${a[i]} + ${a[j]} = ${s} ${s < t ? '< ' + t + ': drop the left' : '> ' + t + ': drop the right'}.`, [A('numbers', a, { ptr: PT({ i, j }), active: [i, j], ghost: [...range(0, i - 1), ...range(j + 1, a.length - 1)] })], { sum: s });
    if (s < t) i++; else j--;
  }
  ANIM['Two Sum II - Input Array Is Sorted'] = W('Opposite-end pointers', C_2P, r.steps);
}

const C_3S = `
for (int k = 0; k < nums.length - 2; k++) {
    if (k > 0 && nums[k] == nums[k - 1]) continue;
    int i = k + 1, j = nums.length - 1;
    while (i < j) {
        int sum = nums[k] + nums[i] + nums[j];
        if (sum < 0) i++;
        else if (sum > 0) j--;
        else {
            result.add(List.of(nums[k], nums[i], nums[j]));
            while (i < j && nums[i] == nums[i + 1]) i++;
            while (i < j && nums[j] == nums[j - 1]) j--;
            i++;
            j--;
        }
    }
}`;
{
  const a = [-4, -1, -1, 0, 1, 2], r = recorder(), res = [];
  for (let k = 0; k < a.length - 2; k++) {
    if (k > 0 && a[k] === a[k - 1]) { r.step(ln(C_3S, 'continue'), `k = ${k}: ${a[k]} repeats the previous value → skip.`, [A('nums (sorted)', a, { ptr: PT({ k }), ghost: [k] }), R('triplets', res)]); continue; }
    let i = k + 1, j = a.length - 1;
    while (i < j) {
      const s = a[k] + a[i] + a[j];
      if (s === 0) {
        res.push([a[k], a[i], a[j]]);
        r.step(ln(C_3S, 'result.add'), `${a[k]} + ${a[i]} + ${a[j]} = 0 → record.`, [A('nums (sorted)', a, { ptr: PT({ k, i, j }), done: [k, i, j] }), R('triplets', res)]);
        while (i < j && a[i] === a[i + 1]) i++; while (i < j && a[j] === a[j - 1]) j--; i++; j--;
      } else {
        r.step(ln(C_3S, s < 0 ? 'if (sum < 0)' : 'else if (sum > 0)'), `${a[k]} + ${a[i]} + ${a[j]} = ${s} ${s < 0 ? '< 0 → i++' : '> 0 → j--'}.`, [A('nums (sorted)', a, { ptr: PT({ k, i, j }), active: [i, j], warn: [k] }), R('triplets', res)], { sum: s });
        if (s < 0) i++; else j--;
      }
    }
  }
  ANIM['3Sum'] = W('Sort + two pointers', C_3S, r.steps);
}

const C_3C = `
int sum = nums[k] + nums[i] + nums[j];
if (Math.abs(sum - target) < Math.abs(best - target)) best = sum;
if (sum == target) return sum;
if (sum < target) i++;
else j--;`;
{
  const a = [-4, -1, 1, 2], t = 1, r = recorder(); let best = a[0] + a[1] + a[2];
  outer: for (let k = 0; k < a.length - 2; k++) { let i = k + 1, j = a.length - 1; while (i < j) { const s = a[k] + a[i] + a[j]; if (Math.abs(s - t) < Math.abs(best - t)) best = s; r.step(ln(C_3C, s === t ? 'return sum' : s < t ? 'i++' : 'j--'), `${a[k]} + ${a[i]} + ${a[j]} = ${s}, distance ${Math.abs(s - t)}. best ${best}.`, [A('nums (sorted)', a, { ptr: PT({ k, i, j }), active: [i, j], warn: [k] })], { sum: s, best }); if (s === t) break outer; if (s < t) i++; else j--; } }
  r.step(ln(C_3C, 'best = sum'), `Closest sum to ${t} is <b>${best}</b>.`, [R('answer', [best], { done: [0] })]);
  ANIM['3Sum Closest'] = W('Sort + two pointers', C_3C, r.steps);
}

const C_3M = `
else if (arr[i] == arr[j]) {
    int m = j - i + 1;
    count += (long) m * (m - 1) / 2;
    break;
} else {
    while (i + 1 < j && arr[i] == arr[i + 1]) { left++; i++; }
    while (j - 1 > i && arr[j] == arr[j - 1]) { right++; j--; }
    count += (long) left * right;
}`;
{
  const a = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5], t = 8, r = recorder(); let count = 0;
  for (let k = 0; k < a.length - 2; k++) {
    let i = k + 1, j = a.length - 1;
    while (i < j) {
      const s = a[k] + a[i] + a[j];
      if (s < t) i++; else if (s > t) j--;
      else if (a[i] === a[j]) { const m = j - i + 1; count += m * (m - 1) / 2; r.step(ln(C_3M, 'm * (m - 1) / 2'), `k = ${k} (${a[k]}): ${a[i]} + ${a[j]} with equal ends, block of ${m} → +${m * (m - 1) / 2}. count ${count}.`, [A('arr (sorted)', a, { ptr: PT({ k, i, j }), warn: [k], done: range(i, j) })], { count }); break; }
      else { let left = 1, right = 1; const i0 = i, j0 = j; while (i + 1 < j && a[i] === a[i + 1]) { left++; i++; } while (j - 1 > i && a[j] === a[j - 1]) { right++; j--; } count += left * right; r.step(ln(C_3M, 'count += (long) left * right'), `k = ${k} (${a[k]}): ${a[i]} + ${a[j]} hits; run of ${left} × run of ${right} → +${left * right}. count ${count}.`, [A('arr (sorted)', a, { ptr: PT({ k, i: i0, j: j0 }), warn: [k], done: [...range(i0, i), ...range(j, j0)] })], { count }); i++; j--; }
    }
  }
  r.step(ln(C_3M, 'break'), `Total index triples: <b>${count}</b>.`, [R('answer', [count], { done: [0] })]);
  ANIM['3Sum With Multiplicity'] = W('Sort + two pointers', C_3M, r.steps);
}

const C_4S = `
List<List<Integer>> kSum(int[] nums, long target, int start, int k) {
    if (k == 2) return twoSumAll(nums, target, start);
    for (int i = start; i < nums.length - k + 1; i++) {
        if (i > start && nums[i] == nums[i - 1]) continue;
        for (List<Integer> rest : kSum(nums, target - nums[i], i + 1, k - 1))
            result.add(nums[i] + rest);
    }
}`;
{
  const a = [-2, -1, 0, 0, 1, 2], r = recorder();
  r.step(ln(C_4S, 'for (int i = start'), 'k = 4, fix −2: solve 3Sum for target 2 on [−1, 0, 0, 1, 2].', [A('nums (sorted)', a, { ptr: PT({ i: 0 }), warn: [0] })], { k: 4, target: 0 });
  r.step(ln(C_4S, 'for (int i = start', 1), 'k = 3, fix −1: two-sum for 3 on [0, 0, 1, 2] → (1, 2). Record [−2, −1, 1, 2].', [A('nums (sorted)', a, { ptr: PT({ k4: 0, k3: 1, i: 4, j: 5 }), done: [0, 1, 4, 5] })]);
  r.step(ln(C_4S, 'k == 2'), 'k = 3, fix 0: two-sum for 2 on [0, 1, 2] → (0, 2). Record [−2, 0, 0, 2]. The second 0 is skipped as a start.', [A('nums (sorted)', a, { ptr: PT({ k4: 0, k3: 2, i: 3, j: 5 }), done: [0, 2, 3, 5] })]);
  r.step(ln(C_4S, 'continue'), 'k = 4, fix −1: target 1 on [0, 0, 1, 2] → [−1, 0, 0, 1]. Fixing 0 gives nothing new. Answer: 3 quadruplets.', [R('quadruplets', [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]], { done: [0, 1, 2] })]);
  ANIM['4Sum'] = W('Generalised k-Sum', C_4S, r.steps);
}

const C_VT = `
for (int k = nums.length - 1; k >= 2; k--) {
    int i = 0, j = k - 1;
    while (i < j) {
        if (nums[i] + nums[j] > nums[k]) {
            count += j - i;
            j--;
        } else i++;
    }
}`;
{
  const a = [2, 2, 3, 4], r = recorder(); let count = 0;
  for (let k = a.length - 1; k >= 2; k--) { let i = 0, j = k - 1; while (i < j) { const ok = a[i] + a[j] > a[k]; if (ok) count += j - i; r.step(ln(C_VT, ok ? 'count += j - i' : 'else i++'), `longest ${a[k]}: ${a[i]} + ${a[j]} ${ok ? `> ${a[k]} → every i in [${i}, ${j - 1}] works, +${j - i}` : `≤ ${a[k]} → i++`}. count ${count}.`, [A('nums (sorted)', a, { ptr: PT({ i, j, k }), warn: [k], active: [i, j], done: ok ? range(i, j - 1) : [] })], { count }); if (ok) j--; else i++; } }
  ANIM['Valid Triangle Number'] = W('Sort + fix largest', C_VT, r.steps);
}

const C_CW = `
while (i < j) {
    best = Math.max(best, (j - i) * Math.min(height[i], height[j]));
    if (height[i] < height[j]) i++;
    else j--;
}`;
{
  const h = [1, 8, 6, 2, 5, 4, 8, 3, 7], r = recorder(); let i = 0, j = h.length - 1, best = 0;
  while (i < j) { const area = (j - i) * Math.min(h[i], h[j]); best = Math.max(best, area); r.step(ln(C_CW, h[i] < h[j] ? 'i++' : 'j--'), `walls ${h[i]} and ${h[j]}, width ${j - i} → area ${area}. Move the ${h[i] < h[j] ? 'left (shorter)' : 'right (shorter or equal)'}. best ${best}.`, [A('height', h, { ptr: PT({ i, j }), active: [i, j], ghost: [...range(0, i - 1), ...range(j + 1, h.length - 1)] })], { area, best }); if (h[i] < h[j]) i++; else j--; }
  ANIM['Container With Most Water'] = W('Opposite-end pointers', C_CW, r.steps);
}

const C_TP = `
for (int i = 0; i < n; i++) left[i] = Math.max(i > 0 ? left[i - 1] : 0, height[i]);
for (int i = n - 1; i >= 0; i--) right[i] = Math.max(i < n - 1 ? right[i + 1] : 0, height[i]);
for (int i = 0; i < n; i++) water += Math.min(left[i], right[i]) - height[i];`;
const C_TR = `
while (i < j) {
    leftMax = Math.max(leftMax, height[i]);
    rightMax = Math.max(rightMax, height[j]);
    if (leftMax < rightMax) water += leftMax - height[i++];
    else water += rightMax - height[j--];
}`;
{
  const h = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], n = h.length, L = [], Rr = [];
  h.forEach((x, i) => L.push(Math.max(i ? L[i - 1] : 0, x))); for (let i = n - 1; i >= 0; i--) Rr[i] = Math.max(i < n - 1 ? Rr[i + 1] : 0, h[i]);
  const wat = h.map((x, i) => Math.min(L[i], Rr[i]) - x), r1 = recorder();
  r1.step(ln(C_TP, 'left[i]'), 'Highest bar from the left up to each index.', [A('height', h), A('left max', L)]);
  r1.step(ln(C_TP, 'right[i]'), 'Highest bar from the right.', [A('height', h), A('left max', L), A('right max', Rr)]);
  r1.step(ln(C_TP, 'water +='), `Water per bar = min(left, right) − height. Total <b>${wat.reduce((p, c) => p + c, 0)}</b>.`, [A('height', h), A('water', wat, { done: wat.map((w, i) => w ? i : -1).filter(i => i >= 0) })], { water: 6 });
  const r2 = recorder(); let i = 0, j = n - 1, lm = 0, rm = 0, w = 0; const got = Array(n).fill(0);
  while (i < j) { lm = Math.max(lm, h[i]); rm = Math.max(rm, h[j]); if (lm < rm) { got[i] = lm - h[i]; w += got[i]; r2.step(ln(C_TR, 'leftMax - height'), `leftMax ${lm} < rightMax ${rm}: bar ${i} holds ${got[i]}. water ${w}.`, [A('height', h, { ptr: PT({ i, j }), active: [i], ghost: [...range(0, i - 1), ...range(j + 1, n - 1)] }), A('water', got)], { leftMax: lm, rightMax: rm, water: w }); i++; } else { got[j] = rm - h[j]; w += got[j]; r2.step(ln(C_TR, 'rightMax - height'), `rightMax ${rm} ≤ leftMax ${lm}: bar ${j} holds ${got[j]}. water ${w}.`, [A('height', h, { ptr: PT({ i, j }), active: [j], ghost: [...range(0, i - 1), ...range(j + 1, n - 1)] }), A('water', got)], { leftMax: lm, rightMax: rm, water: w }); j--; } }
  ANIM['Trapping Rain Water (two pointers)'] = [{ name: 'Prefix and suffix maxima', code: C_TP, steps: r1.steps }, { name: 'Two pointers', code: C_TR, steps: r2.steps }];
}

const C_NS = `
while (i <= j) {
    if (nums[i] + nums[j] <= target) {
        count = (count + pow[j - i]) % MOD;
        i++;
    } else j--;
}`;
{
  const a = [3, 5, 6, 7], t = 9, r = recorder(); let i = 0, j = 3, c = 0;
  while (i <= j) { const ok = a[i] + a[j] <= t; if (ok) c += 2 ** (j - i); r.step(ln(C_NS, ok ? 'count = (count' : 'else j--'), `${a[i]} + ${a[j]} = ${a[i] + a[j]} ${ok ? `≤ ${t}: ${a[i]} as min, any subset of the ${j - i} after it → +${2 ** (j - i)}` : `> ${t}: ${a[j]} is too big → j--`}. count ${c}.`, [A('nums (sorted)', a, { ptr: PT({ i, j }), active: [i, j], done: ok ? range(i + 1, j) : [] })], { count: c }); if (ok) i++; else j--; }
  ANIM['Number of Subsequences That Satisfy the Given Sum Condition'] = W('Sort + two pointers', C_NS, r.steps);
}

const C_MP = `
for (int i = 0, j = nums.length - 1; i < j; i++, j--) best = Math.max(best, nums[i] + nums[j]);`;
{
  const a = [2, 3, 3, 4, 5, 6], r = recorder(); let best = 0;
  for (let i = 0, j = 5; i < j; i++, j--) { best = Math.max(best, a[i] + a[j]); r.step(1, `pair ${a[i]} + ${a[j]} = ${a[i] + a[j]}. best ${best}.`, [A('nums (sorted)', a, { ptr: PT({ i, j }), active: [i, j], done: [...range(0, i - 1), ...range(j + 1, 5)] })], { best }); }
  ANIM['Minimize Maximum Pair Sum in Array'] = W('Sort + pair ends', C_MP, r.steps);
}

const C_DP = `
int target = skill[0] + skill[skill.length - 1];
for (int i = 0, j = skill.length - 1; i < j; i++, j--) {
    if (skill[i] + skill[j] != target) return -1;
    chemistry += (long) skill[i] * skill[j];
}`;
{
  const a = [1, 2, 3, 3, 4, 5], r = recorder(); let ch = 0;
  r.step(ln(C_DP, 'int target'), 'Sorted. target = 1 + 5 = 6.', [A('skill (sorted)', a)], { target: 6 });
  for (let i = 0, j = 5; i < j; i++, j--) { ch += a[i] * a[j]; r.step(ln(C_DP, 'chemistry +='), `team ${a[i]} + ${a[j]} = 6 ✓, product ${a[i] * a[j]}. chemistry ${ch}.`, [A('skill (sorted)', a, { ptr: PT({ i, j }), active: [i, j], done: [...range(0, i - 1), ...range(j + 1, 5)] })], { chemistry: ch }); }
  ANIM['Divide Players Into Teams of Equal Skill'] = W('Sort + pair ends', C_DP, r.steps);
}

const C_MT = `
while (i < players.length && j < trainers.length) {
    if (players[i] <= trainers[j]) i++;
    j++;
}
return i;`;
{
  const p = [4, 7, 9], t = [2, 5, 8, 8], r = recorder(); let i = 0, j = 0;
  while (i < p.length && j < t.length) { const ok = p[i] <= t[j]; r.step(ln(C_MT, ok ? 'i++' : 'j++'), `player ${p[i]} vs trainer ${t[j]}: ${ok ? 'match' : 'too weak, skip the trainer'}.`, [A('players', p, { ptr: PT({ i }), done: range(0, i - 1), active: [i] }), A('trainers', t, { ptr: PT({ j }), active: [j], ghost: range(0, j - 1) })], { matched: i + (ok ? 1 : 0) }); if (ok) i++; j++; }
  r.step(ln(C_MT, 'return i'), `<b>${i}</b> matches.`, [R('answer', [i], { done: [0] })]);
  ANIM['Maximum Matching of Players With Trainers'] = W('Sort + two pointers', C_MT, r.steps);
}

const C_MD = `
while (i < nums1.length && j < nums2.length) {
    if (nums1[i] > nums2[j]) i++;
    else {
        best = Math.max(best, j - i);
        j++;
    }
}`;
{
  const a = [55, 30, 5, 4, 2], b = [100, 20, 10, 10, 5], r = recorder(); let i = 0, j = 0, best = 0;
  while (i < a.length && j < b.length) { const big = a[i] > b[j]; if (!big) best = Math.max(best, j - i); r.step(ln(C_MD, big ? 'i++' : 'best = Math.max'), `nums1[${i}] = ${a[i]} ${big ? '>' : '≤'} nums2[${j}] = ${b[j]}${big ? ' → i++' : `, distance ${j - i}`}. best ${best}.`, [A('nums1', a, { ptr: PT({ i }), active: [i] }), A('nums2', b, { ptr: PT({ j }), active: [j] })], { best }); if (big) i++; else j++; }
  ANIM['Maximum Distance Between a Pair of Values'] = W('Two pointers', C_MD, r.steps);
}
