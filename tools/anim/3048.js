const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3048, Earliest Second to Mark Indices I. More seconds never hurt, so binary search the time. For a fixed time mark every index at its last chance, and let all other seconds save up decrements to pay for it. Viewers play, pause, step or scrub, switch language, change speed and try random values and a schedule.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 0], [2, 1, 3, 1, 2, 3, 1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3], [1, 1, 1, 2, 1, 1, 1]] },
    ex1: { name: ["Có chỉ số không được gọi", "One index is never called"], input: [[0, 1], [2, 2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 3); return [arr(n, () => r(0, 2)), arr(r(n + 1, 9), () => r(1, n))];
  },
  code: [
    ["tìm nhị phân t nhỏ nhất sao cho được(t)          (thêm giây không bao giờ hại)", "binary search the smallest t with ok(t)          (extra seconds never hurt)"],
    ["được(t):   với mỗi chỉ số, lấy lần gọi cuối trong t giây đầu", "ok(t):   for each index take its last call in the first t seconds"],
    ["    có chỉ số không được gọi:   trả về sai", "    some index is never called:   return false"],
    ["    với mỗi giây s:", "    for each second s:"],
    ["        không phải lần gọi cuối:   quỹ += 1", "        not a last call:   fund += 1"],
    ["        là lần gọi cuối của i:   cần quỹ ≥ nums[i],   quỹ −= nums[i]", "        last call of i:   need fund ≥ nums[i],   fund −= nums[i]"],
    ["trả về t, hoặc −1", "return t, or −1"],
  ],

  record([A, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = C.length, sm = m <= 10 && A.every((v) => v < 1000), T = []; const can = (t) => { const L = Array(n).fill(-1); for (let s = 0; s < t; s++) L[C[s] - 1] = s; const miss = L.findIndex((v) => v < 0); if (miss >= 0) return { ok: false, L, miss, F: [] }; let f = 0; const F = []; for (let s = 0; s < t; s++) { const i = C[s] - 1; if (L[i] === s) { if (f < A[i]) { F.push(null); return { ok: false, L, F, bad: s, f, i }; } f -= A[i]; } else f++; F.push(f); } return { ok: true, L, F }; };
    let lo = n, hi = m + 1; while (lo < hi) { const t = lo + ((hi - lo) >> 1), R = can(t); if (sm) T.push({ t, ...R, lo, hi }); if (R.ok) hi = t; else lo = t + 1; } const answer = lo <= m ? lo : -1, W1 = answer > 0 ? can(answer) : null;
    push(0, ["Đánh dấu mọi chỉ số sớm nhất", "Mark every index as early as possible"], ["Mỗi giây: <b>giảm</b> một số bất kỳ đi 1, hoặc <b>đánh dấu</b> chỉ số được gọi nếu nó đã về 0.", "Each second: <b>lower</b> any number by 1, or <b>mark</b> the called index if it is at 0."], {});
    push(0, answer < 0 ? ["Không làm được", "It cannot be done"] : [`Sớm nhất là giây ${num(answer)}`, `The earliest second is ${numE(answer)}`], answer < 0 ? ["Đáp án là <b>−1</b>.", "The answer is <b>−1</b>."] : ["Giây có số là giây đánh dấu, các giây khác dùng để giảm.", "Numbered seconds mark, the others lower."], sm && W1 ? { t: answer, ...W1, F: null } : {});
    push(1, ["Mô phỏng mọi lựa chọn từng giây?", "Try every choice at each second?"], ["Mỗi giây có nhiều cách chọn: số khả năng <b>bùng nổ</b>.", "Each second offers many choices: the count <b>explodes</b>."], {});
    push(2, ["Cố định t, hỏi có kịp không", "Fix t and ask if it is enough"], ["Nên đánh dấu ở <b>lần gọi cuối</b> trong t giây: khi đó có nhiều giây nhất để giảm trước.", "Mark at the <b>last call</b> within t: that leaves the most seconds to lower first."], { lines: [0, 1] });
    T.forEach((t) => push(2, [`Thử t = ${t.t}: ${t.ok ? "kịp" : "không kịp"}`, `Try t = ${t.t}: ${t.ok ? "enough" : "not enough"}`], t.ok ? ["Quỹ giây giảm luôn đủ trả. <b>Thử nhỏ hơn</b>.", "The fund always covers the cost. <b>Try smaller</b>."] : t.miss >= 0 ? [`Chỉ số ${t.miss + 1} <b>không được gọi</b> trong ${t.t} giây. Cần nhiều hơn.`, `Index ${t.miss + 1} is <b>never called</b> in ${t.t} second${es(t.t)}. More is needed.`] : [`Giây ${t.bad + 1}: chỉ số ${t.i + 1} cần <b>${A[t.i]}</b>, quỹ chỉ có <b>${t.f}</b>. Cần nhiều hơn.`, `Second ${t.bad + 1}: index ${t.i + 1} needs <b>${A[t.i]}</b>, the fund has <b>${t.f}</b>. More is needed.`], { ...t, lines: t.ok ? [0, 1, 3, 4, 5] : t.miss >= 0 ? [1, 2] : [3, 4, 5] })); if (!sm) push(2, ["Tìm nhị phân theo t", "Binary search over t"], ["Mỗi lần thử đi qua lịch một lượt.", "Each try walks the schedule once."], { lines: [0, 1, 2, 3, 4, 5] });
    end(answer < 0 ? ["Không có t nào kịp: <b>−1</b>.", "No t is enough: <b>−1</b>."] : [`Giây sớm nhất: <b>${num(answer)}</b>.`, `The earliest second: <b>${numE(answer)}</b>.`], ["Mỗi lần thử O(n + m): <b>O((n + m) log m)</b>.", "Each try is O(n + m): <b>O((n + m) log m)</b>."], ["Có hạn chót? Chờ tới <b>phút cuối</b> mới làm, trước đó <b>tích quỹ</b>.", "Facing deadlines? Act at the <b>last moment</b> and <b>save up</b> before it."], sm && W1 ? { t: answer, ...W1, lines: [6] } : { lines: [6] });
    return { answer, steps, A, C, sm, answer };
  },

  draw(st, g, { A, C, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lịch quá dài để vẽ)", "(schedule too long to draw)"]); else { const m = C.length, co = ["g0", "g3", "g4", "g1", "ink"], t = st.t; note("an", ["giá trị của mỗi chỉ số:", "value of each index:"], { size: 13 }); chips("a", A.map((v, i) => `${i + 1}: ${v}`), (_, i) => co[i % 5] + (st.miss === i || st.i === i ? "!" : ""), { size: 15, min: 48 }); note("cn", ["chỉ số được gọi ở mỗi giây:", "index called at each second:"], { size: 13 }); cells("c", C, (v, s) => (t == null ? co[(v - 1) % 5] : s >= t ? "-" : st.L[v - 1] === s ? (st.bad === s ? "red#" : co[(v - 1) % 5] + "#") : ""), { base: 1, max: 38, h: 32 }); if (st.F && st.F.length) { note("fn", ["quỹ giây giảm sau mỗi giây:", "saved decrements after each second:"], { size: 13 }); cells("f", C.map((_, s) => (s < st.F.length ? (st.F[s] == null ? "✗" : st.F[s]) : "")), (v, s) => (v === "" ? "-" : v === "✗" ? "red!" : "g2" + (st.L[C[s] - 1] === s ? "!" : "")), { idx: 0, max: 38, h: 28, size: 15 }); } if (st.lo != null) chips("z", [[`${st.hi > m ? `đáp án ≥ ${st.lo}, hoặc −1` : `đáp án từ ${st.lo} tới ${st.hi}`}`, `${st.hi > m ? `answer ≥ ${st.lo}, or −1` : `answer from ${st.lo} to ${st.hi}`}`]], () => "soft", { size: 13 }); }
    if (st.done) ans(answer < 0 ? ["−1: không thể", "−1: impossible"] : [`giây ${answer}`, `second ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
