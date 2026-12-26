const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4006, Count Valid Prefixes. Once a prefix may be shuffled, only its number of zeros and ones matters: it can alternate exactly when the two counts differ by at most 1. Viewers play, pause, step or scrub, switch language, change speed and try random binary strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["00101"] },
    ex1: { name: ["Toàn chữ số 0", "All zeros"], input: ["0000"] },
    ex2: { name: ["Lệch rồi cân lại", "Off balance, then level"], input: ["111000"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const p = 0.3 + Math.random() * 0.4; return [arr(r(4, 8), () => (Math.random() < p ? "1" : "0")).join("")];
  },
  code: [
    "balance = count = 0",
    "for ch in s:",
    "    balance += 1 if ch == \"0\" else -1",
    "    if abs(balance) <= 1:",
    "        count += 1",
    "return count",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, B = []; let b = 0, c = 0; for (const ch of s) { b += ch === "0" ? 1 : -1; const ok = Math.abs(b) <= 1; if (ok) c++; B.push({ b, ok, c }); }
    const answer = c, sorted = (t) => [...t].sort().join(""), alt = (k, f) => Array.from({ length: k }, (_, i) => (i + f) % 2).join("");
    let plain = 0; for (let k = 1; k <= n; k++) if ([0, 1].some((f) => sorted(alt(k, f)) === sorted(s.slice(0, k)))) plain++; if (plain !== answer) throw new Error("recorded run differs from building the alternating strings");
    let keep = 1; while (keep < n && s[keep] !== s[keep - 1]) keep++;
    const z = (k) => [...s.slice(0, k)].filter((v) => v === "0").length, best = B.reduce((a, q, i) => (q.ok ? i + 1 : a), 1), shuf = alt(best, z(best) * 2 >= best ? 0 : 1), sg = (v) => String(v).replace("-", "−");
    push(0, ["Tiền tố nào xếp lại được thành xen kẽ?", "Which prefixes can be made to alternate?"], ["Xen kẽ là không có hai ký tự liền nhau giống nhau, như 0101. Mỗi tiền tố được <b>xáo tùy ý</b>.", "Alternating means no two neighbours are equal, like 0101. Each prefix may be <b>shuffled freely</b>."], { k: -1 });
    push(0, [`Đáp án của ví dụ này: ${answer}`, `This example's answer: ${answer}`], [`Có <b>${answer}</b> trong ${n} tiền tố xếp được. Ví dụ ${s.slice(0, best)} xếp thành <b>${shuf}</b>.`, `<b>${answer}</b> of the ${n} prefixes can. For example ${s.slice(0, best)} becomes <b>${shuf}</b>.`], { k: -1, show: best });
    push(1, ["Xem tiền tố đã xen kẽ sẵn chưa?", "Check if it already alternates?"], keep < answer ? [`Để nguyên thứ tự thì chỉ <b>${keep}</b> tiền tố xen kẽ, đáp án là ${answer}. Còn thử mọi cách xáo thì quá nhiều.`, `Left as they are, only <b>${keep}</b> prefix${keep === 1 ? "" : "es"} alternate${keep === 1 ? "s" : ""}; the answer is ${answer}. And trying every shuffle is far too many.`] : [`Lần này ra đúng ${keep}, nhưng nói chung ta được xáo nên sẽ đếm thiếu. Thử mọi cách xáo thì quá nhiều.`, `It gives ${keep}, right this time, but shuffling is allowed, so in general it counts too few. And trying every shuffle is far too many.`], { k: -1, keep });
    push(1, ["Xáo được thì chỉ còn số lượng", "After shuffling, only counts matter"], ["0 và 1 thay phiên nhau, nên số lượng <b>chênh nhau tối đa 1</b>. Ngược lại, chênh tối đa 1 thì đặt loại nhiều hơn trước rồi luân phiên.", "Zeros and ones take turns, so their counts <b>differ by at most 1</b>. And if they do, start with the more common one and take turns."], { k: -1 });
    push(2, ["Độ lệch = số chữ 0 − số chữ 1", "Balance = zeros − ones"], ["Bắt đầu ở 0. Gặp 0 thì đi lên, gặp 1 thì đi xuống. Dải xanh là vùng từ −1 tới 1.", "It starts at 0. A 0 goes up, a 1 goes down. The green band is from −1 to 1."], { k: 0, lines: [0] });
    B.forEach((q, i) => push(2, [`Gặp ${s[i]}: lệch ${sg(q.b)}, ${q.ok ? "được" : "không được"}`, `Read ${s[i]}: balance ${sg(q.b)}, ${q.ok ? "valid" : "not valid"}`], [`Tiền tố ${s.slice(0, i + 1)} có ${z(i + 1)} chữ 0 và ${i + 1 - z(i + 1)} chữ 1. ${q.ok ? `Đếm được <b>${q.c}</b>.` : "Lệch quá 1, bỏ qua."}`, `The prefix ${s.slice(0, i + 1)} has ${z(i + 1)} zero${es(z(i + 1))} and ${i + 1 - z(i + 1)} one${es(i + 1 - z(i + 1))}. ${q.ok ? `That makes <b>${q.c}</b>.` : "More than 1 apart, so skip it."}`], { k: i + 1, now: 1, lines: q.ok ? [1, 2, 3, 4] : [1, 2, 3] }));
    end([`Có <b>${answer}</b> tiền tố xếp lại được thành xen kẽ.`, `<b>${answer}</b> prefix${answer === 1 ? "" : "es"} can be rearranged to alternate.`], ["Đi qua chuỗi một lần, nhớ một con số: <b>O(n)</b>, bộ nhớ O(1).", "One pass with a single number to remember: <b>O(n)</b>, O(1) memory."], ["Được xáo tùy ý thì <b>thứ tự vô nghĩa</b>, hãy đếm. Hai loại ký tự thì một biến độ lệch là đủ.", "If you may shuffle freely, <b>order means nothing</b>: count instead. With two kinds, one balance is enough."], { k: n, lines: [5] });
    return { answer, steps, s, n, B, shuf };
  },

  draw(st, g, { s, n, B, shuf, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const A = [...s], mg = st.k < 0 ? 0 : 60, R = cells("a", A, (v, i) => (st.keep ? (i < st.keep ? "g2" : "red") : st.show ? (i < st.show ? "g2" : "line") : st.k < 0 ? "g0" : i === st.k - 1 && st.now ? "g1#" : i < st.k ? "g0" : "line"), { idx: false, h: 36, x: (W + mg) / 2, w: W - mg - 14, max: 50 });
    if (st.show) { g.line("ar", (W + mg) / 2, y, (W + mg) / 2, y + 22, { c: "g2", w: 3, arrow: true }); y += 28; cells("z", [...shuf], () => "g2#", { idx: false, h: 36, x: R.X(0) + (st.show - 1) / 2 * R.c, w: R.c * st.show, max: R.c }); }
    if (st.k >= 0) {
      const mx = Math.max(2, ...B.map((q) => Math.abs(q.b))), up = Math.max(1, ...B.map((q) => q.b)), dn = Math.max(1, ...B.map((q) => -q.b)), u = Math.min(30, 170 / (up + dn)), y0 = y + 20 + up * u, X = (i) => R.X(0) + (i - 1) * R.c, Y = (v) => y0 - v * u, l = X(0) - 20, rr = X(n) + 20;
      g.box("band", (l + rr) / 2, y0, rr - l, 2 * u + 4, { c: "g2", fill: "tint", r: 6, layer: 0 });
      g.line("ax", l, y0, rr, y0, { c: "line" });
      for (let v = -dn; v <= up; v++) g.text("v" + v, l - 12, Y(v), String(v).replace("-", "−"), { size: 13 });
      const at = (i) => [X(i), Y(i ? B[i - 1].b : 0)];
      for (let i = 1; i <= st.k; i++) g.line("l" + i, ...at(i - 1), ...at(i), { c: "soft", w: 2.4 });
      for (let i = 0; i <= st.k; i++) { const v = i ? B[i - 1].b : 0, ok = !i || B[i - 1].ok; g.box("p" + i, ...at(i), Math.min(27, R.c - 4), Math.min(22, u), { t: String(v).replace("-", "−"), size: Math.min(14, u * .75), bold: true, r: 6, c: i ? (ok ? "g2" : "red") : "g0", fill: "solid", on: st.now && i === st.k }); }
      y = y0 + dn * u + 20;
      const c = st.k ? B[st.k - 1].c : 0; if (!st.done) note("c", [`đếm được: ${c}`, `counted: ${c}`], { size: 15.5, bold: true, c: "g2" });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
