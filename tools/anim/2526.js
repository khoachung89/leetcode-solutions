const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2526, Find Consecutive Integers from a Data Stream. No need to keep the last k numbers. One number is enough: how long the current streak of the wanted value is. A match makes it grow by one, anything else sends it back to zero. Viewers play, pause, step or scrub, switch language, change speed and try random streams of calls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["DataStream", "consec", "consec", "consec", "consec", "consec", "consec", "consec", "consec"], [[7, 3], [7], [7], [5], [7], [7], [7], [7], [2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["DataStream", "consec", "consec", "consec", "consec"], [[4, 3], [4], [4], [4], [3]]] },
    ex1: { name: ["Chỉ cần một số", "Just one is needed"], input: [["DataStream", "consec", "consec", "consec"], [[2, 1], [2], [1], [2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const v = r(1, 3), o = ["DataStream"], a = [[v, r(1, 4)]]; for (let q = r(5, 10); q--;) { o.push("consec"); a.push([r(0, 9) < 7 ? v : r(1, 4)]); } return [o, a];
  },
  code: [
    ["khởi tạo:   nhớ value và k,     chuỗi = 0", "start:   remember value and k,     streak = 0"],
    ["consec(số):", "consec(num):"],
    ["    số = value:   chuỗi += 1", "    num = value:   streak += 1"],
    ["    khác:   chuỗi = 0", "    otherwise:   streak = 0"],
    ["    trả về chuỗi ≥ k", "    return streak ≥ k"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const [v, k] = args[0], S = args.slice(1).map((a) => a[0]), n = S.length, sm = n <= 12, answer = [null], T = []; let z = 0; S.forEach((x, i) => { const o = z; z = x === v ? z + 1 : 0; answer.push(z >= k); T.push({ i, x, z, o, ok: z >= k }); });
    const yes = answer.filter((a) => a === true).length;
    push(0, [`${num(k)} số cuối có đều bằng ${num(v)} không?`, k === 1 ? `Is the last number ${numE(v)}?` : `Are the last ${numE(k)} numbers all ${numE(v)}?`], ["Các số đến <b>từng số một</b>. Sau mỗi số phải trả lời ngay.", "Numbers arrive <b>one by one</b>. Answer right after each."], { up: -1 });
    push(0, ["Chưa đủ số thì trả lời không", "Too few numbers means no"], [`Ở đây có ${num(n)} số đến, ${num(yes)} lần trả lời <b>có</b>.`, `Here ${numE(n)} number${es(n)} arrive${n === 1 ? "s" : ""}, with ${numE(yes)} answer${es(yes)} of <b>yes</b>.`], { up: n - 1, all: true });
    push(1, ["Giữ k số cuối rồi xem lại?", "Keep the last k and recheck?"], ["k tới 100.000 mà có 100.000 lần hỏi: mỗi lần xem lại <b>cả k số</b> thì quá chậm.", "k may be 100,000 with 100,000 calls: rechecking <b>all k numbers</b> each time is too slow."], { up: n - 1, win: true });
    push(2, ["Chỉ nhớ độ dài chuỗi hiện tại", "Remember only the current streak"], [`Đếm xem có bao nhiêu số ${num(v)} <b>liền nhau tính từ cuối</b>.`, `Count how many ${numE(v)}s stand <b>in a row at the end</b>.`], { up: -1, z: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.x === v ? [`Đến ${num(t.x)}: chuỗi dài ${t.z}`, `${numE(t.x)} arrives: streak ${t.z}`] : [`Đến ${num(t.x)}: chuỗi về 0`, `${numE(t.x)} arrives: streak 0`], [`${t.z} ${t.ok ? "≥" : "<"} ${num(k)}: trả lời <b>${t.ok ? "có" : "không"}</b>.`, `${t.z} ${t.ok ? "≥" : "<"} ${numE(k)}: answer <b>${t.ok ? "yes" : "no"}</b>.`], { up: t.i, z: t.z, ok: t.ok, cur: true, lines: [1, t.x === v ? 2 : 3, 4] })); else push(2, ["Mỗi số một phép so sánh", "One comparison per number"], ["Bằng thì cộng 1, khác thì về 0.", "Equal adds 1, otherwise back to 0."], { lines: [1, 2, 3, 4] });
    end([`Trả lời <b>có</b> ${num(yes)} lần.`, `<b>Yes</b> was answered ${yes === 1 ? "once" : `${numE(yes)} times`}.`], ["Mỗi lần gọi <b>O(1)</b>, chỉ nhớ một số đếm.", "Each call is <b>O(1)</b>, storing one counter."], ["Hỏi về đoạn cuối của luồng? Nhớ <b>độ dài chuỗi</b> thay vì cả đoạn.", "Asking about the end of a stream? Keep the <b>streak length</b>, not the items."], { up: n - 1, all: true });
    return { answer, steps, S, v0: v, k0: k, n, sm, res: answer.slice(1), yes };
  },

  draw(st, g, { S, v0, k0, n, sm, res, yes }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("h", [`giá trị cần: ${v0}, k = ${k0}`, `wanted value: ${v0}, k = ${k0}`], { size: 13.5, bold: true }); if (!sm) note("b", ["(luồng quá dài để vẽ)", "(stream too long to draw)"]); else { const u = st.up, s0 = st.z ? u - st.z + 1 : -1, C = cells("s", S, (v, i) => (i > u ? "-" : st.cur && i === u ? (v === v0 ? "g1!" : "red!") : st.win && i > u - k0 ? "red" : st.z && i >= s0 ? "g1" : v === v0 && !st.cur ? "g0" : ""), { max: 40, base: 1 }), w = C.c / 2; if (st.z) g.line("z", C.X(s0) - w + 3, y + 1, C.X(u) + w - 3, y + 1, { c: st.ok ? "g2" : "g1", w: 3.4 }); y += 12; const y1 = y + 12; S.forEach((_, i) => { if (i <= u && !st.win) g.text("r" + i, C.X(i), y1, res[i] ? "✓" : "✗", { size: 16, bold: true, c: res[i] ? "g2" : "red" }); }); y += 28; if (st.z != null) { const m = Math.min(12, Math.max(k0, st.z)); if (k0 <= 12) { note("zn", [`chuỗi: ${st.z}, cần ${k0}`, `streak: ${st.z} of ${k0}`], { size: 13 }); const bw = Math.min(26, (W - 20) / m), x0 = W / 2 - (bw * m) / 2; for (let i = 0; i < m; i++) g.box("m" + i, x0 + bw * (i + 0.5), y + 8, bw - 4, 14, { c: i < st.z ? (st.ok ? "g2" : "g1") : "soft", fill: i < st.z ? "solid" : "none", dash: i >= st.z, r: 4 }); y += 20; } } }
    if (st.done) ans([`có: ${yes} lần`, `yes: ${yes} time${yes === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
