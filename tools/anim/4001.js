const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4001, Aggregate Two Time Series. Merge the two timelines with one pointer each: a pointer always rests on the first entry not yet passed, which is the real value when the times match and the borrowed one when they do not. Viewers play, pause, step or scrub, switch language, change speed and try random series.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3], [4, 1], [6, 4]], [[2, 2], [4, 5], [7, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 3], [4, 1]], [[2, 2], [5, 2]]] },
    ex1: { name: ["Một chuỗi hết sớm", "One series ends early"], input: [[[1, 1], [2, 2], [3, 3]], [[10, 9]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const mk = () => { const T = new Set(arr(r(1, 5), () => r(1, 12))); return [...T].sort((a, b) => a - b).map((t) => [t, r(1, 9)]); }; return [mk(), mk()];
  },
  code: [
    ["i = 0,  j = 0", "i = 0,  j = 0"],
    ["khi còn phần tử ở một trong hai chuỗi:", "while either series has entries left:"],
    ["    t = mốc nhỏ hơn trong hai mốc đang đứng", "    t = the smaller of the two current times"],
    ["    ghi [t, giá trị ở i + giá trị ở j]   (hết chuỗi: 0)", "    record [t, value at i + value at j]   (past the end: 0)"],
    ["    con trỏ nào có mốc bằng t thì tiến lên", "    advance every pointer whose time equals t"],
    ["return kết quả", "return result"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = [...new Set([...A, ...B].map((p) => p[0]))].sort((a, b) => a - b), log = []; let i = 0, j = 0; while (i < A.length || j < B.length) { const a = i < A.length ? A[i] : null, b = j < B.length ? B[j] : null, t = Math.min(a ? a[0] : Infinity, b ? b[0] : Infinity); log.push({ t, a, b, s: (a ? a[1] : 0) + (b ? b[1] : 0) }); if (a && a[0] === t) i++; if (b && b[0] === t) j++; }
    const answer = log.map((l) => [l.t, l.s]), gap = log.find((l) => (l.a && l.a[0] !== l.t) || (l.b && l.b[0] !== l.t)), dry = log.find((l) => !l.a || !l.b), show = answer.slice(0, 6).map((p) => `[${p.join(", ")}]`).join(", ");
    const say = (x, t, w, e) => (!x ? [`chuỗi ${w} đã hết, góp <b>0</b>`, `series ${w} is over and gives <b>0</b>`] : x[0] === t ? [`chuỗi ${w} có <b>${num(x[1])}</b>`, `series ${w} has <b>${numE(x[1])}</b>`] : [`chuỗi ${w} mượn <b>${num(x[1])}</b> của mốc ${num(x[0])}`, `series ${w} borrows <b>${numE(x[1])}</b> from time ${numE(x[0])}`]), cap = (s) => s[0].toUpperCase() + s.slice(1);
    push(0, ["Hai chuỗi, mốc thời gian khác nhau", "Two series with different times"], [`Cần tổng của hai chuỗi ở <b>mọi mốc</b> có mặt trong ít nhất một chuỗi. Ở đây có ${T.length} mốc.`, `We need the sum of both series at <b>every time</b> that appears in either one. Here there ${T.length === 1 ? "is 1 time" : `are ${T.length} times`}.`], {});
    push(0, ["Thiếu mốc thì mượn mốc kế tiếp", "A missing time borrows the next one"], gap ? (() => { const l = gap, x = l.a && l.a[0] !== l.t ? [l.a, 1] : [l.b, 2], s = say(x[0], l.t, x[1]); return [`Ở mốc ${num(l.t)}, ${s[0]}. Không còn mốc nào sau thì góp 0.`, `At time ${numE(l.t)}, ${s[1]}. With nothing later, it gives 0.`]; })() : ["Chuỗi không có mốc nào đó thì <b>lấy giá trị ở mốc sau gần nhất</b> của chính nó, hoặc 0 nếu hết.", "A series lacking a time <b>uses its own next later value</b>, or 0 when none is left."], gap ? { k: log.indexOf(gap) } : {});
    push(1, ["Mượn mốc đứng trước?", "Borrow the previous value?"], ["Nhiều hệ thống giữ giá trị <b>trước đó</b>, nhưng bài này ngược lại: mượn giá trị <b>phía sau</b>. Đọc kỹ đề.", "Many systems keep the <b>earlier</b> value, but this problem does the opposite: it borrows from <b>later</b>. Read carefully."], {});
    push(1, ["Mỗi mốc dò lại từ đầu?", "Search from the start each time?"], ["200.000 mốc, mỗi mốc dò cả chuỗi 100.000 phần tử: <b>20 tỉ</b> bước. Hai chuỗi đã sắp sẵn, đừng bỏ phí.", "200,000 times, each scanning 100,000 entries: <b>20 billion</b> steps. Both series are already sorted, so use that."], {});
    push(2, ["Mỗi chuỗi một con trỏ", "One pointer per series"], ["Con trỏ luôn đứng ở <b>mốc đầu tiên chưa đi qua</b>. Mốc cần mượn chỉ tiến lên, không bao giờ lùi.", "A pointer always rests on <b>the first time not yet passed</b>. The value to borrow only moves forward."], { k: 0, plan: true, lines: [0] });
    log.slice(0, 11).forEach((l, k) => { const a = say(l.a, l.t, 1), b = say(l.b, l.t, 2); push(2, [`Mốc ${num(l.t)}: tổng ${num(l.s)}`, `Time ${numE(l.t)}: sum ${numE(l.s)}`], [`${cap(a[0])}, ${b[0]}. Cộng lại <b>${num(l.s)}</b>.`, `${cap(a[1])}, ${b[1]}. Together <b>${numE(l.s)}</b>.`], { k, upto: k + 1, lines: [1, 2, 3, 4] }); });
    end([`Kết quả: <b>${show}${answer.length > 6 ? ", …" : ""}</b>.`, `Result: <b>${show}${answer.length > 6 ? ", …" : ""}</b>.`], ["Mỗi phần tử được đi qua <b>đúng một lần</b>.", "Each entry is passed <b>exactly once</b>."], ["Hai dãy đã sắp sẵn: <b>trộn bằng hai con trỏ</b>, như trong sắp xếp trộn.", "Two sorted lists: <b>merge them with two pointers</b>, as in merge sort."], { upto: T.length, lines: [5] });
    return { answer, steps, A, B, T, log };
  },

  draw(st, g, { A, B, T, log, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const l = st.k !== undefined ? log[st.k] : null, row = (S, x) => T.map((t) => { const e = S.find((p) => p[0] === t); return e ? e[1] : l && !st.plan && l.t === t ? (x ? x[1] : 0) : ""; }), rows = [row(A, l && l.a), row(B, l && l.b)]; if (st.upto) rows.push(T.map((_, i) => (i < st.upto ? log[i].s : "")));
    note("n", ["mỗi cột là một mốc thời gian", "one column per time"], { size: 13 });
    const tb = table("t", rows, (v, i, j) => { const t = T[j]; if (i === 2) return l && t === l.t ? "g2!" : v === "" ? "-" : "g2"; const x = l && (i ? l.b : l.a), real = (i ? B : A).some((p) => p[0] === t), c = i ? "g1" : "g0"; if (st.plan) return x && x[0] === t ? c + "!" : real ? c : "-"; if (l && t === l.t && !real) return x ? c + "~" : "soft"; if (x && x[0] === t) return c + "!"; return real ? c : "-"; }, { top: T, side: [["chuỗi 1", "series 1"], ["chuỗi 2", "series 2"], ["tổng", "sum"]], sw: 58, max: 56, h: 42 });
    if (l) { const j = T.indexOf(l.t); g.text("at", tb.X(j), y + 6, "▲", { size: 15, c: "red", bold: true }); y += 18; if (!st.plan) note("bn", ["nét đứt: giá trị mượn từ mốc viền đậm", "dashed: borrowed from the thick-edged time"], { size: 13 }); }
    if (st.done) ans([`${answer.length} mốc`, `${answer.length} time${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
