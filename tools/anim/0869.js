const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 869, Reordered Power of 2. Turn the question round: there are only 31 powers of two to look at, and two numbers are rearrangements of each other exactly when their sorted digits agree. Viewers play, pause, step or scrub, switch language, change speed and try random one number up to a billion.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [9218] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [46] },
    ex1: { name: ["Không xếp được", "Cannot be done"], input: [46875] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 1) ? +(() => { const d = [...String(2 ** r(0, 29))]; for (let i = d.length - 1; i > 0; i--) { const j = r(0, i); [d[i], d[j]] = [d[j], d[i]]; } const k = d.findIndex((c) => c !== "0"); [d[0], d[k]] = [d[k], d[0]]; return d.join(""); })() : r(1, 99999)];
  },
  code: [
    ["mẫu = các chữ số của n, sắp tăng", "target = digits of n, sorted"],
    ["với e = 0, 1, …, 30:", "for e = 0, 1, …, 30:"],
    ["    sắp các chữ số của 2^e", "    sort the digits of 2^e"],
    ["    trùng với mẫu: trả về đúng", "    same as target: return true"],
    ["trả về sai", "return false"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sg = (v) => [...String(v)].sort().join(""), s = String(n), t = sg(n), d = s.length, P = []; for (let e = 0; e <= 30; e++) if (String(2 ** e).length === d) P.push([e, 2 ** e]); const hit = P.findIndex((p) => sg(p[1]) === t), answer = hit >= 0, sup = (e) => [...String(e)].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join(""), R = P.map(([e, v]) => [`2${sup(e)}`, String(v)]); let f = 1; for (let i = 2; i <= d; i++) f *= i; const rng = Array.from({ length: P.length }, (_, i) => i);
    push(0, ["Đổi chỗ chữ số để được lũy thừa của 2?", "Shuffle digits into a power of 2?"], [`Được đổi chỗ các chữ số của <b>${s}</b>, không để số 0 đứng đầu. Có cách nào ra 1, 2, 4, 8, 16, … không?`, `Rearrange the digits of <b>${s}</b>, with no leading 0. Can it become one of 1, 2, 4, 8, 16, …?`], { z: 0, m: -1 });
    push(0, answer ? [`Được: ${P[hit][1]}`, `Yes: ${P[hit][1]}`] : ["Không được", "No"], answer ? [`${P[hit][1]} = <b>${R[hit][0]}</b> dùng đúng các chữ số đó.`, `${P[hit][1]} = <b>${R[hit][0]}</b> uses exactly these digits.`] : ["Không lũy thừa nào của 2 có đúng các chữ số đó.", "No power of 2 has exactly these digits."], { z: 0, m: answer ? hit : -1, all: answer ? 0 : 1 });
    push(1, ["Thử mọi cách xếp chữ số?", "Try every order of the digits?"], [`${d} chữ số có tới <b>${num(f)}</b> cách xếp, 10 chữ số thì hơn 3,6 triệu, lại phải để ý số 0 đứng đầu.`, `${d} digit${es(d)} can be ordered in up to <b>${numE(f)}</b> way${es(f)}, 10 digits in over 3.6 million, and leading zeros need care.`], { z: 0, m: -1 });
    push(2, ["Hỏi ngược lại", "Ask it the other way"], [`Từ 2⁰ tới 2³⁰ chỉ có <b>31</b> lũy thừa, và chỉ ${P.length} số có ${d} chữ số. Với từng số, hỏi: <b>có cùng bộ chữ số với ${s} không?</b>`, `From 2⁰ to 2³⁰ there are only <b>31</b> powers, and just ${P.length} with ${d} digit${es(d)}. Ask of each: <b>does it have the same digits as ${s}?</b>`], { z: 0, m: -1, lines: [1] });
    push(2, ["Sắp chữ số lại để so", "Sort the digits to compare"], [`Hai số là hoán vị của nhau đúng khi <b>chữ số sắp tăng giống nhau</b>. Của ${s} là <b>${t}</b>.`, `Two numbers are rearrangements exactly when <b>their sorted digits agree</b>. For ${s} that is <b>${t}</b>.`], { z: 1, m: -1, k: 0, lines: [0] });
    P.slice(0, hit < 0 ? P.length : hit + 1).forEach(([e, v], i) => push(2, [`${v} → ${sg(v)}`, `${v} → ${sg(v)}`], i === hit ? [`Trùng với ${t}: <b>được</b>. Lũy thừa của 2 không bao giờ bắt đầu bằng 0, nên khỏi lo số 0.`, `Same as ${t}: <b>yes</b>. A power of 2 never starts with 0, so zeros need no care.`] : [`Khác ${t}, xét số tiếp theo.`, `Not ${t}, go on.`], { z: 1, m: i === hit ? i : -1, k: i + 1, cur: i, lines: i === hit ? [1, 2, 3] : [1, 2] }));
    end([answer ? `<b>true</b>: xếp được thành ${P[hit][1]}.` : "<b>false</b>: không xếp được.", answer ? `<b>true</b>: it becomes ${P[hit][1]}.` : "<b>false</b>: it cannot be done."], ["31 số, mỗi số tối đa 10 chữ số: gần như <b>hằng số</b>.", "31 numbers of at most 10 digits: practically <b>constant</b>."], ["Hai bên khớp nhau thì <b>duyệt bên ít hơn</b>, và so bằng <b>dạng đã sắp</b>.", "When matching two sides, <b>loop over the smaller one</b> and compare a <b>sorted form</b>."], { z: 1, m: hit, k: answer ? hit + 1 : P.length, all: answer ? 0 : 1 });
    return { answer, steps, s, R, d, answer };
  },

  draw(st, g, { s, R, d, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const sw = 40 + d * 7.2, sz = Math.min(34, (W - sw - 16) / d), x0 = sw + (W - sw - 16 - d * sz) / 2 + 4, row = (key, v, cy, srt, look, lab) => { const o = [...v].map((c, i) => [c, i]), q = [...o].sort((a, b) => a[0].localeCompare(b[0]) || a[1] - b[1]), pos = []; (srt ? q : o).forEach((e, p) => { pos[e[1]] = p; }); g.text(key + "l", x0 - 8, cy, lab, { size: 13, a: "end", bold: look !== "soft", c: look === "soft" ? "soft" : look }); o.forEach(([c], i) => g.box(key + i, x0 + (pos[i] + 0.5) * sz, cy, sz - 3, 30, { t: c, size: Math.max(12, Math.min(16, sz * 0.62)), bold: true, r: 5, c: look, fill: look === "soft" ? "pane" : "tint" })); }; const y0 = y + 20; row("n", s, y0, st.z, "g0", `n = ${s}`); g.line("ln", 14, y0 + 25, W - 14, y0 + 25, { c: "line", w: 1.2 }); R.forEach((r, i) => row("r" + i, r[1], y0 + 52 + i * 36, st.z && (st.k || 0) > i, st.m === i ? "g2" : st.cur === i ? "g1" : st.all || (st.k || 0) > i ? "red" : "soft", `${r[0]} = ${r[1]}`)); y = y0 + 52 + (R.length - 1) * 36 + 22; note("nt", st.z ? ["đã sắp tăng: n và những số đã xét", "sorted: n and the numbers already checked"] : [`mọi lũy thừa của 2 có ${d} chữ số`, `all powers of 2 with ${d} digit${d === 1 ? "" : "s"}`], { size: 12.5, c: "soft" });
    if (st.done) ans(answer ? ["true: xếp được", "true: possible"] : ["false: không xếp được", "false: impossible"]);
    g.text("floor", 0, y, "");
  },
};
