const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3915, Maximum Sum of Alternating Subsequence With Distance at Least K. Each place keeps two best sums, one whose last move went up and one whose last move went down, and each is built from the other kind among places far enough back. Viewers play, pause, step or scrub, switch language, change speed and try random rows. It reads like a zigzag dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 6, 8, 4, 3, 9, 7, 5], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 5, 4, 2, 4], 1] },
    far: { name: ["Cách xa quá", "Too far apart"], input: [[4, 1, 5, 2, 6], 5] },
  },
  random() {
    const n = 6 + Math.floor(Math.random() * 4);
    return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 9)), 1 + Math.floor(Math.random() * 3)];
  },
  code: [
    ["up[i]: tổng tốt nhất kết thúc ở i, vừa đi lên", "up[i]: best sum ending at i, just went up"],
    ["down[i]: tổng tốt nhất kết thúc ở i, vừa đi xuống", "down[i]: best sum ending at i, just went down"],
    "for i in range(n):",
    ["    j = i - k: từ giờ dùng được, chèn vào hai cây", "    j = i - k: usable from now on, add to both trees"],
    ["    up[i] = nums[i] + max(down[j]) với nums[j] < nums[i]", "    up[i] = nums[i] + max(down[j]) with nums[j] < nums[i]"],
    ["    down[i] = nums[i] + max(up[j]) với nums[j] > nums[i]", "    down[i] = nums[i] + max(up[j]) with nums[j] > nums[i]"],
    "return max(up + down)",
  ],

  record([nums, k]) {
    const n = nums.length, steps = [], pic = n <= 14, top = Math.max(...nums), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); };
    const tree = () => { const t = Array(top + 1).fill(-1); return t; }, lowT = tree(), highT = tree(), up = [], down = [], pu = [], pd = [], add = (t, i, j, val) => { for (; i <= top; i += i & -i) if (t[i] < 0 || val[t[i]] < val[j]) t[i] = j; }, ask = (t, i, val) => { let b = -1; for (; i > 0; i -= i & -i) if (t[i] >= 0 && (b < 0 || val[t[i]] > val[b])) b = t[i]; return b; };
    let best = 0, tag = null; for (let i = 0; i < n; i++) { const j = i - k, v = nums[i]; if (j >= 0) { add(lowT, nums[j], j, down); add(highT, top + 1 - nums[j], j, up); } pu[i] = ask(lowT, v - 1, down); pd[i] = ask(highT, top - v, up); up[i] = v + (pu[i] < 0 ? 0 : down[pu[i]]); down[i] = v + (pd[i] < 0 ? 0 : up[pd[i]]); if (up[i] > best) { best = up[i]; tag = [i, 1]; } if (down[i] > best) { best = down[i]; tag = [i, 0]; } }
    const answer = best, path = []; for (let [i, u] = tag; i >= 0;) { path.push(i); i = u ? pu[i] : pd[i]; u = 1 - u; } path.reverse();
    if (n <= 12) { let b = 0; for (let s = 1; s < 1 << n; s++) { let l = -1, l2 = -1, sum = 0, ok = true; for (let i = 0; i < n && ok; i++) if (s >> i & 1) { if (l >= 0) { if (i - l < k || nums[i] === nums[l]) ok = false; if (l2 >= 0 && (nums[l] - nums[l2]) * (nums[i] - nums[l]) >= 0) ok = false; } l2 = l; l = i; sum += nums[i]; } if (ok) b = Math.max(b, sum); } if (b !== answer) throw new Error("the two rows differ from trying every choice"); }
    const one = [], po = []; let wb = 0; if (n <= 300) for (let i = 0; i < n; i++) { po[i] = -1; for (let j = 0; j <= i - k; j++) if (nums[j] !== nums[i] && (po[i] < 0 || one[j] > one[po[i]])) po[i] = j; one[i] = nums[i] + (po[i] < 0 ? 0 : one[po[i]]); if (one[i] > one[wb]) wb = i; } const wrong = [], w = one[wb] ?? answer; if (one.length) for (let i = wb; i >= 0; i = po[i]) wrong.push(i); wrong.reverse();
    const vals = (p) => p.length > 12 ? `${p.length} số` : p.map((i) => nums[i]).join(", "), valsE = (p) => p.length > 12 ? `${p.length} numbers` : vals(p), end = { path, up: pic ? up : null, down };

    push(0, ["Lên rồi xuống, rồi lại lên", "Up, then down, then up"], [`Chọn vài số từ trái sang sao cho giá trị <b>lên xuống xen kẽ</b>, và hai số liền nhau được chọn phải cách nhau <b>ít nhất ${k}</b> chỗ.`, `Pick some numbers from left to right so the values go <b>up and down in turn</b>, with neighbours in the pick at least <b>${k}</b> place${k === 1 ? "" : "s"} apart.`]);
    push(0, ["Tổng lớn nhất", "The largest sum"], [`Tốt nhất ở đây là <b>${vals(path)}</b>, tổng <b>${answer}</b>.`, `The best here is <b>${valsE(path)}</b>, with sum <b>${answer}</b>.`], { path });
    push(1, ["Mỗi chỗ một tổng tốt nhất?", "One best sum per place?"], w !== answer ? [`Chỉ nhớ một tổng thì không biết bước trước <b>lên hay xuống</b>. Kết quả là ${vals(wrong)}, tổng <b>${w}</b>, nhưng dãy này <b>đi cùng chiều hai lần</b>, không hợp lệ.`, `With one sum we forget whether the last move went <b>up or down</b>. We get ${valsE(wrong)}, sum <b>${w}</b>, but it <b>goes the same way twice</b>, so it is not allowed.`] : [`Chỉ nhớ một tổng thì không biết bước trước <b>lên hay xuống</b>. Ở đây tình cờ vẫn ra <b>${w}</b>, nhưng thường sẽ ra dãy đi cùng chiều hai lần.`, `With one sum we forget whether the last move went <b>up or down</b>. Here it happens to give <b>${w}</b>, but usually it goes the same way twice.`], { path: wrong, bad: w !== answer });
    push(1, ["Thử mọi cách chọn?", "Try every pick?"], ["Mỗi số lấy hoặc bỏ: 2ⁿ cách. Với 100.000 số thì không thể.", "Take or skip each number: 2ⁿ ways. Hopeless for 100,000 numbers."]);
    push(2, ["Mỗi chỗ hai tổng", "Two sums per place"], ["Ở mỗi chỗ i giữ hai số: tổng tốt nhất nếu bước cuối vừa <b>đi lên</b> tới i, và nếu vừa <b>đi xuống</b> tới i. Bắt đầu mới tại i thì cả hai đều bằng chính số đó.", "At each place i keep two sums: the best if the last move went <b>up</b> to i, and the best if it went <b>down</b> to i. Starting fresh at i makes both equal to the number itself."], { up: [], down: [], lines: [0, 1] });
    push(2, ["Lên thì nối sau xuống", "Up follows down"], ["Muốn vừa đi <b>lên</b> tới i, nối sau tổng <b>xuống</b> tốt nhất của một số <b>thấp hơn</b>. Muốn vừa đi <b>xuống</b>, nối sau tổng <b>lên</b> của một số <b>cao hơn</b>.", "To have just gone <b>up</b> to i, extend the best <b>down</b> sum of a <b>lower</b> number. To have just gone <b>down</b>, extend the best <b>up</b> sum of a <b>higher</b> one."], { up: [], down: [], lines: [4, 5] });
    push(2, ["Tìm nhanh số tốt nhất", "Find the best one quickly"], [`Khi tới i, chỗ i − ${k} vừa đủ xa và <b>đủ xa mãi về sau</b>, nên chỉ thêm dần. Cất tổng theo <b>giá trị</b> trong cây Fenwick thì hỏi “tốt nhất trong các số thấp hơn” chỉ mất khoảng 17 bước.`, `At place i, place i − ${k} has just become far enough and <b>stays so</b>, so we only ever add. Storing sums by <b>value</b> in a Fenwick tree answers “best among lower numbers” in about 17 steps.`], { up: [], down: [], lines: [3] });
    if (pic) for (let i = 0; i < n; i++) { const far = i - k, a = pu[i], b = pd[i]; push(2, [`Số ${nums[i]} ở chỗ ${i}`, `Number ${nums[i]} at place ${i}`], [`${far < 0 ? "Chưa có chỗ nào đủ xa, nên bắt đầu mới." : `Dùng được chỗ ${far ? "0 đến " + far : "0"}. `}${far < 0 ? "" : a < 0 ? "Không có số thấp hơn: đi lên thì bắt đầu mới. " : `Đi lên từ ${nums[a]}: ${nums[i]} + ${down[a]} = <b>${up[i]}</b>. `}${far < 0 ? "" : b < 0 ? "Không có số cao hơn: đi xuống thì bắt đầu mới." : `Đi xuống từ ${nums[b]}: ${nums[i]} + ${up[b]} = <b>${down[i]}</b>.`}`, `${far < 0 ? "No place is far enough back yet, so start fresh." : `Usable: place${far ? "s 0 to " + far : " 0"}. `}${far < 0 ? "" : a < 0 ? "Nothing lower: going up starts fresh. " : `Up from ${nums[a]}: ${nums[i]} + ${down[a]} = <b>${up[i]}</b>. `}${far < 0 ? "" : b < 0 ? "Nothing higher: going down starts fresh." : `Down from ${nums[b]}: ${nums[i]} + ${up[b]} = <b>${down[i]}</b>.`}`], { up: up.slice(0, i + 1), down: down.slice(0, i + 1), at: i, far, a, b, lines: [2, 3, 4, 5] }); }
    push(3, [`Đáp án: ${answer}`, `Answer: ${answer}`], [`Số lớn nhất trong cả hai hàng là <b>${answer}</b>, đến từ dãy ${vals(path)}.`, `The largest number in either row is <b>${answer}</b>, from ${valsE(path)}.`], { ...end, win: tag, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chỗ vài lượt trên cây Fenwick: <b>O(n log V)</b>, V là giá trị lớn nhất. Bộ nhớ O(n + V).", "A few Fenwick tree walks per place: <b>O(n log V)</b>, where V is the largest value. Memory is O(n + V)."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dãy lên xuống xen kẽ thì giữ <b>hai trạng thái</b>, cái này nối sau cái kia. Điều kiện “cách xa ít nhất k” chỉ là <b>thêm muộn k bước</b>.", "For up and down in turn, keep <b>two states</b>, each built on the other. “At least k apart” only means <b>adding k steps late</b>."], end);
    return { nums, k, n, top, pic, answer, steps };
  },

  draw(st, g, { nums, k, n, top, pic }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`dãy ${n} số, cách nhau ít nhất ${k}`, `a row of ${n} numbers, at least ${k} apart`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const lab = side ? 90 : 44, a = Math.min(side ? 64 : 48, (W - lab - 6) / n), x0 = W / 2 - (lab + n * a) / 2 + lab, X = (i) => x0 + (i + .5) * a, B = a - 7, fs = (t, w, m) => Math.min(m, w * 1.65 / String(t).length), H = 130, base = 146, Y = (i) => base - 26 - nums[i] / top * (H - 30), pick = st.path || [], col = st.bad ? "red" : "g2";
    nums.forEach((v, i) => {
      const on = pick.includes(i), at = st.at === i, isA = st.a === i, isB = st.b === i, late = st.at !== undefined && i > st.far && !at, c = on ? col : at ? "g3" : isA ? "g0" : isB ? "g1" : "g0";
      g.box("b" + i, X(i), (Y(i) + base) / 2, B, base - Y(i), { c: on || at || isA || isB ? c : "line", fill: on || at || isA || isB ? "tint" : "pane", r: 5, dim: (late || pick.length && !on) && .6 });
      g.box("n" + i, X(i), Y(i) + 13, B, 26, { t: v, size: fs(v, B, 17), bold: true, r: 6, c, fill: on || at || isA || isB ? "solid" : "pane", layer: 2, dim: (late || pick.length && !on) && .6 }); g.text("i" + i, X(i), base + 11, i, { size: 12, c: "soft" });
    });
    for (let z = 1; z < pick.length; z++) { const p = pick[z - 1], q = pick[z]; g.line("p" + z, X(p), Y(p) - 7, X(q), Y(q) - 7, { c: col, w: 3, arrow: true, layer: 2 }); }
    const y1 = base + 42; if (st.up) {
      [["up", ["vừa lên", "went up"], st.up, "g0", 1], ["dn", side ? ["vừa xuống", "went down"] : ["xuống", "down"], st.down, "g1", 0]].forEach(([key, name, row, c, u], z) => { const y = y1 + z * 36; g.text("l" + key, x0 - 6, y, !side && !z ? ["lên", "up"] : name, { a: "end", size: side ? 14 : 13, bold: true, c }); for (let i = 0; i < n; i++) { const v = row[i], src = u ? st.b === i : st.a === i, now = st.at === i, win = st.win && st.win[0] === i && st.win[1] === u; g.box(key + i, X(i), y, B, 28, { t: v ?? "", size: fs(v ?? "", B, 16), bold: now || src || win, r: 6, c: win ? "g2" : v === undefined ? "line" : c, fill: win || src ? "solid" : now ? "tint" : "pane" }); } });
    } else g.text("cap", W / 2, y1 + 4, [`chọn cách nhau ít nhất ${k} chỗ`, `picks at least ${k} apart`], { size: side ? 14 : 13, c: "soft" });
    g.text("floor", 0, y1 + 58, "");
  },
};
