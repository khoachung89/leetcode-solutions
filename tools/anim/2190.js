const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2190, Most Frequent Number Following Key In an Array. Every place where the key stands casts one vote for the number right after it. Count the votes and keep the leader while counting. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 10 numbers with a unique winner.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 5, 3, 3, 1, 5, 3, 1, 3], 1] },
    ex1: { name: ["Số key đứng ngay sau chính nó", "The key follows itself"], input: [[2, 2, 2, 2, 3], 2] },
    ex2: { name: ["Key đứng cuối mảng", "The key comes last"], input: [[4, 1, 4, 2, 4, 2, 4], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    for (;;) { const key = r(1, 4), A = arr(r(5, 10), () => r(1, 5)), c = {}; for (let i = 0; i + 1 < A.length; i++) if (A[i] === key) c[A[i + 1]] = (c[A[i + 1]] || 0) + 1; const v = Object.values(c).sort((a, b) => b - a); if (v.length && v[0] !== v[1]) return [A, key]; }
  },
  code: [
    "best, best_count = -1, 0",
    "for i in range(len(nums) - 1):",
    "    if nums[i] == key:",
    "        t = nums[i + 1]",
    "        count[t] = count.get(t, 0) + 1",
    "        if count[t] > best_count:",
    "            best, best_count = t, count[t]",
    "return best",
  ],

  record([A, key]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, V = [], cnt = {}, all = {};
    for (let i = 0; i + 1 < n; i++) if (A[i] === key) V.push(i + 1);
    A.forEach((v) => { all[v] = (all[v] || 0) + 1; });
    const plain = [...new Set(A)].map((t) => [V.filter((i) => A[i] === t).length, t]).sort((a, b) => b[0] - a[0])[0], com = Object.keys(all).map(Number).sort((a, b) => all[b] - all[a])[0], wrong = com !== plain[1];
    push(0, [`Số nào hay đứng ngay sau ${key} nhất?`, `Which number most often follows ${key}?`], [`Chỉ xét số nằm <b>sát bên phải</b> một số ${key}. Đáp án luôn chỉ có một.`, `Only the number <b>right after</b> a ${key} matters. The answer is always unique.`], { v: 0 });
    push(0, [`Đáp án: ${plain[1]}`, `The answer: ${plain[1]}`], [`Có <b>${plain[0]}</b> lần số ${plain[1]} đứng ngay sau ${key}, nhiều hơn mọi số khác.`, `The number ${plain[1]} comes right after ${key} <b>${plain[0]}</b> time${es(plain[0])}, more than any other.`], { v: V.length });
    push(1, ["Lấy số xuất hiện nhiều nhất?", "Take the most common number?"], wrong ? [`Đếm cả mảng thì ${com} đứng đầu với ${all[com]} lần. <b>Sai</b>: không phải lần nào nó cũng đứng ngay sau ${key}.`, `Over the whole array ${com} leads with ${all[com]} copies. <b>Wrong</b>: they do not all come right after ${key}.`] : [`Ở đây ${com} tình cờ cũng nhiều nhất cả mảng (${all[com]} lần). Nhưng đề chỉ tính những lần đứng ngay sau ${key}.`, `Here ${com} also happens to be the most common overall (${all[com]} times). But only copies right after ${key} count.`], { v: 0, com });
    push(1, [`Mỗi số ${key} bỏ một phiếu`, `Each ${key} casts one vote`], [`Phiếu dành cho số đứng ngay sau nó. Việc còn lại là <b>đếm phiếu</b>, và ta nhớ luôn ai đang dẫn đầu.`, `The vote goes to the number right after it. What is left is <b>counting votes</b>, and we remember the leader as we go.`], { v: 0, vote: true });
    push(2, ["Chưa có phiếu nào", "No votes yet"], ["Đi từ trái sang phải, dừng trước số cuối cùng vì sau nó không còn ai.", "Walk from left to right and stop before the last number, since nothing comes after it."], { v: 0, lines: [0] });
    let best = -1, bc = 0, sk = [];
    const flush = () => { if (sk.length && n <= 40) push(2, sk.length === 1 ? [`${A[sk[0]]} không phải ${key}: bỏ qua`, `${A[sk[0]]} is not ${key}: skip`] : [`Bỏ qua ${sk.length} số khác ${key}`, `Skip ${sk.length} numbers that are not ${key}`], ["Số đứng sau chúng không được phiếu nào.", "Whatever follows them gets no vote."].map((s, q) => (sk.length === 1 ? ["Số đứng sau nó không được phiếu.", "The number after it gets no vote."][q] : s)), { v: V.filter((i) => i <= sk[0]).length, sk, best, lines: [1, 2] }); sk = []; };
    for (let i = 0; i + 1 < n; i++) {
      if (A[i] !== key) { sk.push(i); continue; }
      flush();
      const t = A[i + 1], c = (cnt[t] = (cnt[t] || 0) + 1), up = c > bc, was = best;
      if (up) { best = t; bc = c; }
      push(2, [`Sau ${key} là ${t}: thêm một phiếu cho ${t}`, `After ${key} comes ${t}: a vote for ${t}`], [`Số ${t} có <b>${c}</b> phiếu` + (up ? (was === t ? ", tiếp tục dẫn đầu." : ", lên dẫn đầu.") : `, chưa vượt được ${best} (${bc} phiếu).`), `${t} has <b>${c}</b> vote${es(c)}` + (up ? (was === t ? " and stays in the lead." : " and takes the lead.") : `, not more than ${best} (${bc} vote${es(bc)}).`)], { v: V.filter((q) => q <= i + 1).length, i, best, lines: up ? [2, 3, 4, 5, 6] : [2, 3, 4, 5] });
    }
    flush();
    if (A[n - 1] === key) push(2, [`Số ${key} cuối cùng không có ai phía sau`, `The last ${key} has nothing after it`], ["Nó không bỏ phiếu nào, nên vòng lặp dừng trước nó.", "It casts no vote, so the loop stops before it."], { v: V.length, best, sk: [n - 1], lines: [1] });
    const answer = best;
    if (answer !== plain[1]) throw new Error("recorded run differs from counting every value");
    end([`Số <b>${answer}</b> thắng với ${bc} phiếu.`, `<b>${answer}</b> wins with ${bc} vote${es(bc)}.`], ["Một lượt đi, mỗi phiếu ghi vào bảng băm: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "One pass, each vote goes into a hash map: <b>O(n)</b> time, <b>O(n)</b> memory."], ["Hỏi “cái gì hay đi sau cái gì”? Coi mỗi <b>cặp kề nhau</b> là một phiếu rồi đếm bằng bảng băm.", "“What usually comes after what?” Treat each <b>neighbouring pair</b> as a vote and count with a hash map."], { v: V.length, best });
    return { answer, steps, A, key, V };
  },

  draw(st, g, { A, key, V, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 2; const n = A.length, R = cells("a", A, (v, i) => { if (st.com !== undefined) return v === st.com ? "red#" : "soft"; if (st.i !== undefined) return i === st.i ? "g0#" : i === st.i + 1 ? "g1#" : v === key ? "g0" : "soft"; if (st.sk) return st.sk.includes(i) ? "line!" : v === key ? "g0" : "soft"; if (st.vote && V.includes(i)) return v === key ? "g0#" : "g1"; return v === key ? "g0#" : "soft"; }, { max: 50, idx: false });
    if (st.vote) V.forEach((i) => g.line("ar" + i, R.X(i - 1) + 3, R.y + 23, R.X(i) - 3, R.y + 24, { c: "g1", arrow: true, w: 2.4, bend: -14 }));
    y += 20;
    if (st.com !== undefined) note("cm", [`số ${st.com}: ${A.filter((v) => v === st.com).length} lần trong cả mảng`, `${st.com}: ${A.filter((v) => v === st.com).length} copies in the whole array`], { bold: true, c: "red" });
    else if (!st.vote && !(st.part === 0 && !st.v)) {
      const D = [...new Set(V.map((i) => A[i]))], most = Math.max(...D.map((t) => V.filter((i) => A[i] === t).length)), cw = Math.min(90, (W - 8) / D.length), hh = 26, top = y + 4, base = top + most * hh + 6, CX = (j) => W / 2 + (j - (D.length - 1) / 2) * cw, q = D.map(() => 0), lead = st.best ?? answer;
      V.forEach((i, m) => { const j = D.indexOf(A[i]), h = q[j]++; if (m < st.v) g.box("b" + i, CX(j), base - 4 - hh * (h + .5), Math.min(56, cw - 10), hh - 4, { t: "", r: 5, from: [R.X(i), R.y], ...look(st.i !== undefined && i === st.i + 1 ? "g1#" : A[i] === lead ? "g2#" : "g0") }); });
      g.line("bs", CX(0) - cw / 2, base, CX(D.length - 1) + cw / 2, base, { c: "line", w: 2 });
      D.forEach((t, j) => { const c = V.slice(0, st.v).filter((i) => A[i] === t).length; g.text("l" + j, CX(j), base + 15, c ? g.t(["số ", ""]) + t : " ", { size: 17, bold: true, c: "ink" }); g.text("c" + j, CX(j), base + 34, c ? c + g.t([" phiếu", c === 1 ? " vote" : " votes"]) : " ", { size: 13.5, bold: true, c: t === lead ? "g2" : "g0" }); });
      y = base + 48;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
