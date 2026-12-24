const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3948, Lexicographically Maximum MEX Array. The first entry can be at most the MEX of everything left, and the shortest piece that reaches it leaves the most behind, so a right to left pass and one greedy scan are enough. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a greedy array partition visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 0, 1, 0, 3, 1, 0, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 0]] },
    zero: { name: ["Hết số 0", "Out of zeros"], input: [[0, 2, 7, 7]] },
  },
  random() {
    return [Array.from({ length: 6 + Math.floor(Math.random() * 4) }, () => Math.floor(Math.random() * Math.random() * 6))];
  },
  code: [
    ["# suf[i]: MEX của nums[i:], tính từ phải sang", "# suf[i]: MEX of nums[i:], computed from the right"],
    "mex = 0",
    "for i in range(n - 1, -1, -1):",
    "    present.add(nums[i])",
    "    while mex in present: mex += 1",
    "    suf[i] = mex",
    "while i < n:",
    "    M = suf[i]",
    ["    if M == 0: res.append(0); i += 1; continue", "    if M == 0: res.append(0); i += 1; continue"],
    ["    quét tới khi gặp đủ 0..M-1", "    scan until all of 0..M-1 are seen"],
    "    res.append(M)",
  ],

  record([nums]) {
    const n = nums.length, steps = [], suf = Array(n), S = new Set(); let mex = 0; for (let i = n - 1; i >= 0; i--) { S.add(nums[i]); while (S.has(mex)) mex++; suf[i] = mex; }
    const res = [], cuts = [], log = []; for (let i = 0; i < n;) { const M = suf[i], s = i; if (!M) { res.push(0); cuts.push([i, i]); log.push({ i, s, M, seen: [], done: true }); i++; continue; } const seen = new Set(); while (seen.size < M) { const v = nums[i], fresh = v < M && !seen.has(v); if (v < M) seen.add(v); log.push({ i, s, M, v, fresh, seen: [...seen], done: seen.size === M }); i++; } res.push(M); cuts.push([s, i - 1]); }
    const answer = res, mexOf = (a) => { let k = 0; while (a.includes(k)) k++; return k; }; if (n <= 12) { let b = null; const less = (x, y) => { for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i] < y[i]; return x.length < y.length; }; for (let s = 0; s < 1 << (n - 1); s++) { const o = []; let p = 0; for (let i = 0; i < n; i++) if (i === n - 1 || s >> i & 1) { o.push(mexOf(nums.slice(p, i + 1))); p = i + 1; } if (!b || less(b, o)) b = o; } if (b.join() !== res.join()) throw new Error("the greedy cut differs from trying every cut"); }
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 70) steps.push({ part, title, text, ...extra }); }, list = `[${res.length > 12 ? res.slice(0, 12).join(", ") + ", …" : res.join(", ")}]`, seg = (c) => nums.slice(c[0], c[1] + 1).join(", "), chip = (r) => [{ c: "g2", t: [`Dãy: <strong>[${r.join(", ")}]</strong>`, `List: <strong>[${r.join(", ")}]</strong>`] }], all = { cuts, res };

    push(0, ["Cắt dãy, ghi MEX từng đoạn", "Cut the row and note each MEX"], [`<b>MEX</b> của một đoạn là số nhỏ nhất từ 0 trở lên mà đoạn đó <b>không có</b>. Cắt dãy thành các đoạn, ghi MEX của từng đoạn từ trái sang.`, "The <b>MEX</b> of a piece is the smallest number from 0 up that it <b>does not have</b>. Cut the row into pieces and write their MEX from left to right."], {});
    push(0, ["Dãy lớn nhất theo từ điển", "The largest list in dictionary order"], [`So từng vị trí từ trái sang; nếu giống nhau hết thì dãy <b>dài hơn</b> thắng. Tốt nhất ở đây là <b>${list}</b>.`, `Compare place by place from the left; if all are equal the <b>longer</b> list wins. The best here is <b>${list}</b>.`], all);
    push(1, ["Để nguyên cả dãy?", "Leave it in one piece?"], res.length > 1 ? [`Cả dãy có MEX ${suf[0]}, lớn nhất có thể. Nhưng [${suf[0]}] lại thua ${list}, vì dãy kia bắt đầu y hệt mà <b>dài hơn</b>.`, `The whole row has MEX ${suf[0]}, the largest possible. But [${suf[0]}] loses to ${list}, which starts the same and is <b>longer</b>.`] : [`Ở đây để nguyên tình cờ là tốt nhất. Nhưng thường thì phần đuôi còn cắt ra được, và dãy <b>dài hơn</b> sẽ thắng.`, `Here one piece happens to be best. But usually the tail can still be cut off, and the <b>longer</b> list wins.`], { cuts: [[0, n - 1]], res: [suf[0]], bad: res.length > 1 });
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], ["Giữa hai số nào cũng có thể cắt hoặc không: <b>2ⁿ⁻¹</b> cách. Với 100.000 số thì không thể.", "Between any two numbers we may cut or not: <b>2ⁿ⁻¹</b> ways. With 100,000 numbers that is impossible."], {});
    push(2, ["Số đầu tiên lớn nhất là bao nhiêu?", "How large can the first entry be?"], ["Thêm số vào một đoạn thì MEX chỉ tăng hoặc giữ nguyên. Vì vậy MEX lớn nhất của đoạn đầu chính là <b>MEX của toàn bộ phần còn lại</b>.", "Adding numbers to a piece only raises its MEX or keeps it. So the largest MEX the first piece can have is the <b>MEX of everything left</b>."], { lines: [0, 7] });
    push(2, ["Tính MEX từ mỗi vị trí tới cuối", "MEX from each place to the end"], [`Đi từ phải sang trái, gom dần các số đã thấy. MEX chỉ có thể tăng, nên một con đếm đi lên là đủ. Từ đầu dãy, MEX là <b>${suf[0]}</b>.`, `Walk from right to left, collecting the numbers seen. The MEX can only go up, so one rising counter is enough. From the start of the row it is <b>${suf[0]}</b>.`], { suf: true, lines: [1, 2, 3, 4, 5] });
    push(2, ["Đạt mức đó thì cắt ngay", "Cut as soon as it is reached"], ["Nhiều chỗ cắt cho cùng MEX. Chọn đoạn <b>ngắn nhất</b>: để lại càng nhiều số phía sau thì phần sau <b>không bao giờ thiệt</b>, vì số thừa luôn gộp được vào đoạn kế tiếp.", "Many cuts give the same MEX. Take the <b>shortest</b> piece: leaving more numbers behind <b>never hurts</b>, since spare ones can always join the next piece."], { suf: true, cuts: cuts.slice(0, 1), res: res.slice(0, 1), lines: [9, 10] });
    let done = 0; const out = [];
    for (const e of log.slice(0, 56)) {
      const base = { suf: true, cuts: cuts.slice(0, done).concat([[e.s, e.i]]), open: !e.done, at: e.i, M: e.M, seen: e.seen };
      if (!e.M) { out.push(0); done++; push(2, ["Không còn số 0: đoạn một số", "No 0 left: single pieces"], ["Từ đây MEX luôn là 0. Muốn dãy dài nhất thì cắt <b>từng số một</b>: thêm một số 0 vào dãy.", "From here the MEX is always 0. For the longest list, cut <b>one number at a time</b>: add a 0 to the list."], { ...base, res: [...out], calc: chip(out), lines: [6, 7, 8] }); continue; }
      const miss = Array.from({ length: e.M }, (_, x) => x).filter((x) => !e.seen.includes(x)); if (e.done) { out.push(e.M); done++; }
      push(2, e.done ? [`Gặp ${e.v}: đủ rồi, cắt`, `See ${e.v}: complete, cut`] : [`Gặp ${e.v}`, `See ${e.v}`], [`${e.i === e.s ? `Phần còn lại có MEX ${e.M}, nên cần gom đủ 0 đến ${e.M - 1}. ` : ""}${e.fresh ? `Số ${e.v} đang cần, đánh dấu.` : e.v >= e.M ? `Số ${e.v} không cần cho MEX ${e.M}.` : `Số ${e.v} đã có rồi.`} ${e.done ? `Đủ cả, đoạn này cho <b>${e.M}</b>.` : `Còn thiếu ${miss.join(", ")}.`}`, `${e.i === e.s ? `What is left has MEX ${e.M}, so collect all of 0 to ${e.M - 1}. ` : ""}${e.fresh ? `${e.v} is needed, tick it.` : e.v >= e.M ? `${e.v} is not needed for MEX ${e.M}.` : `${e.v} was seen already.`} ${e.done ? `All there: this piece gives <b>${e.M}</b>.` : `Still missing ${miss.join(", ")}.`}`], { ...base, res: [...out], calc: chip(out), lines: e.done ? [9, 10] : e.i === e.s ? [6, 7, 9] : [9] });
    }
    push(3, [`Đáp án: ${list}`, `Answer: ${list}`], [`Dãy có ${cuts.length} đoạn: ${cuts.slice(0, 8).map((c) => `(${seg(c)})`).join(" ")}${cuts.length > 8 ? " …" : ""}.`, `The row splits into ${cuts.length} piece${cuts.length === 1 ? "" : "s"}: ${cuts.slice(0, 8).map((c) => `(${seg(c)})`).join(" ")}${cuts.length > 8 ? " …" : ""}.`], { ...all, calc: chip(res), lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số được nhìn hai lần, một lần từ phải và một lần từ trái: <b>O(n)</b>. Bộ nhớ O(n).", "Each number is looked at twice, once from the right and once from the left: <b>O(n)</b>. Memory is O(n)."], all);
    push(3, ["Điều nên nhớ", "What to remember"], ["Lớn nhất theo từ điển thì lo <b>số đầu tiên trước</b>. Khi nhiều cách cho cùng số đầu, chọn cách <b>để lại nhiều nhất</b> cho phần sau.", "For the largest list in dictionary order, settle the <b>first entry first</b>. When several choices tie, take the one that <b>leaves the most</b> for later."], all);
    return { nums, n, suf, res, answer, steps, top: Math.max(1, suf[0]) };
  },

  draw(st, g, { nums, n, suf, top }) {
    const { W } = g, side = W >= 640, a = Math.min(side ? 68 : 48, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * a, B = Math.min(38, a - 7), y = 32, fs = (t, w, m) => Math.min(m, w * 1.65 / String(t).length), C = ["g2", "g1", "g3", "g4", "g0"], cuts = st.cuts || [];
    cuts.forEach(([p, q], z) => { const open = st.open && z === cuts.length - 1; g.box("cut" + z, (X(p) + X(q)) / 2, y, (q - p + 1) * a - 3, 48, { c: st.bad ? "red" : open ? "soft" : C[z % 5], fill: open ? "none" : "tint", dash: open, r: 9, layer: 0 }); if (!open && st.res) g.text("m" + z, (X(p) + X(q)) / 2, y + 38, st.res[z], { size: 17, bold: true, c: st.bad ? "red" : C[z % 5] }); });
    nums.forEach((v, i) => { const past = cuts.some(([p, q]) => i >= p && i <= q); g.box("n" + i, X(i), y, B, 34, { t: v, size: fs(v, B, 18), bold: true, r: 7, c: st.at === i ? "red" : "g0", fill: st.at === i ? "solid" : "pane", dim: st.at !== undefined && !past && .6 }); });
    if (st.suf) { g.text("sl", W / 2, 96, ["MEX từ vị trí này tới cuối dãy", "MEX from this place to the end"], { size: side ? 14 : 13, c: "g3" }); suf.forEach((v, i) => { const now = st.M !== undefined && cuts.length && cuts[cuts.length - 1][0] === i; g.box("s" + i, X(i), 120, B, 27, { t: v, size: 15, bold: now, r: 5, c: "g3", fill: now ? "solid" : "pane" }); }); }
    else if (!cuts.length) g.text("cap", W / 2, y + 44, ["dãy ban đầu", "the starting row"], { size: side ? 14 : 13, c: "soft" });
    if (st.M) { const w = Math.min(44, (W - 10) / st.M); g.text("nl", W / 2, 156, ["cần gom đủ", "still to collect"], { size: side ? 14 : 13, c: "soft" }); for (let v = 0; v < st.M; v++) { const ok = st.seen.includes(v); g.box("k" + v, W / 2 + (v - (st.M - 1) / 2) * w, 182, w - 7, 30, { t: v, size: 16, bold: true, r: 8, c: ok ? "g2" : "line", fill: ok ? "solid" : "pane", dash: !ok }); } }
    g.text("floor", 0, 200, "");
  },
};
