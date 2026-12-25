const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3680, Generate Schedule. Seat the teams on a circle and group matches by the distance from home to guest. Most distances are safe when listed in order; the two neighbouring ones are walked in jumps of two. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of teams.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5] },
    ex1: { name: ["Bốn đội thì không xếp được", "Four teams are too few"], input: [4] },
  },
  expected: () => undefined,
  raw: (x) => x,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 9)];
  },
  code: [
    ["nếu n < 5:   return [ ]", "if n < 5:   return [ ]"],
    ["với khoảng cách d = 2 → n − 2:", "for distance d = 2 → n − 2:"],
    ["    với i = 0 → n − 1:   thêm trận (i, i + d)", "    for i = 0 → n − 1:   add match (i, i + d)"],
    ["xếp các cạnh kề (e, e + 1) theo bước nhảy 2", "order the neighbour pairs (e, e + 1) in jumps of 2"],
    ["thêm trận (e, e + 1) theo thứ tự đó", "add matches (e, e + 1) in that order"],
    ["thêm trận (e + 1, e) theo thứ tự đó   (n chẵn: xoay đi một bước)", "add matches (e + 1, e) in that order   (n even: rotated one step)"],
    ["return lịch", "return schedule"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const B = [], S = []; if (n >= 5) { for (let d = 2; d <= n - 2; d++) B.push({ d, m: Array.from({ length: n }, (_, i) => [i, (i + d) % n]) }); let f, g; if (n % 2) f = g = Array.from({ length: n }, (_, k) => (2 * k) % n); else { const e = [], o = []; for (let i = 0; i < n; i++) (i % 2 ? o : e).push(i); f = [...e, ...o]; g = [...e.slice(1), e[0], ...o.slice(1), o[0]]; } B.push({ d: 1, m: f.map((e) => [e, (e + 1) % n]) }); B.push({ d: n - 1, m: g.map((e) => [(e + 1) % n, e]) }); } B.forEach((b) => S.push(...b.m)); const answer = S, tot = n * (n - 1), p = (q) => `${q[0]}–${q[1]}`;
    push(0, [`${n} đội, ${num(tot)} trận`, `${n} teams, ${numE(tot)} matches`], ["Mỗi cặp đá <b>hai trận</b>, sân nhà và sân khách. Mỗi ngày một trận, <b>không đội nào đá hai ngày liền</b>.", "Each pair plays <b>twice</b>, home and away. One match a day, and <b>no team plays on consecutive days</b>."], { m: null });
    push(0, answer.length ? ["Xếp được một lịch", "A schedule exists"] : ["Không xếp được", "No schedule exists"], answer.length ? [`Bắt đầu bằng <b>${S.slice(0, 4).map(p).join(", ")}, …</b>`, `It begins with <b>${S.slice(0, 4).map(p).join(", ")}, …</b>`] : ["Trả về <b>danh sách rỗng</b>.", "Return <b>an empty list</b>."], answer.length ? { m: S[1], pv: S[0] } : { m: null });
    push(1, ["Thử xếp từng ngày rồi quay lui?", "Fill day by day and backtrack?"], ["Lịch dễ <b>kẹt ở cuối</b> và phải lùi rất xa. 50 đội có 2.450 trận.", "It tends to <b>get stuck near the end</b> and back up far. 50 teams mean 2,450 matches."], { m: null });
    push(1, ["Khi nào chắc chắn không được?", "When is it impossible?"], ["Hai ngày liền cần <b>4 đội khác nhau</b>. Đúng 4 đội thì ngày mai bị ép vào hai đội vừa nghỉ, cứ lặp mãi <b>hai cặp</b>.", "Two days in a row need <b>4 different teams</b>. With exactly 4, tomorrow is forced to the two rested teams, and only <b>two pairs</b> ever play."], { m: [0, 1], pv: n > 3 ? [2, 3] : null });
    if (n < 5) push(2, [`n = ${n} < 5: dừng`, `n = ${n} < 5: stop`], n < 4 ? ["Không đủ 4 đội cho hai ngày liền.", "There are not 4 teams for two days in a row."] : ["Chỉ hai cặp được đá, thiếu các cặp khác.", "Only two pairs ever play; the others never do."], { m: null, lines: [0] });
    else { push(2, ["Xếp các đội thành vòng tròn", "Seat the teams on a circle"], [`Khoảng cách của trận = số bước từ <b>đội nhà</b> tới <b>đội khách</b>. Mỗi khoảng cách có đúng ${n} trận.`, `A match's distance = steps from <b>home</b> to <b>guest</b>. Each distance has exactly ${n} matches.`], { m: null, lines: [1] });
    B.forEach((b, bi) => { const near = b.d === 1 || b.d === n - 1, det = bi === 0 || b.d === 1, prev = bi ? B[bi - 1].m.at(-1) : null; if (det) b.m.forEach((q, i) => push(2, [`Trận ${p(q)}`, `Match ${p(q)}`], !i ? (near ? ["Khoảng cách 1 là hai đội <b>kề nhau</b>. Đi lần lượt sẽ đụng, nên <b>nhảy 2 bước</b>.", "Distance 1 joins <b>neighbours</b>. In plain order they clash, so <b>jump by 2</b>."] : [`Khoảng cách ${b.d}: bắt đầu từ đội 0.`, `Distance ${b.d}: start from team 0.`]) : near ? [`Đội ${b.m[i - 1].join(" và ")} được <b>nghỉ</b>.`, `Teams ${b.m[i - 1].join(" and ")} <b>rest</b>.`] : ["Xoay cả trận đi một bước: <b>không trùng đội nào</b> với hôm qua.", "Turn the match by one step: <b>no team in common</b> with yesterday."], { b: bi, i, m: q, pv: i ? b.m[i - 1] : prev, lines: near ? [3, 4] : [1, 2] })); else push(2, near ? ["Các cặp kề, đổi sân", "Neighbours, venues swapped"] : [`Khoảng cách ${b.d}: ${n} trận nữa`, `Distance ${b.d}: ${n} more matches`], near ? [n % 2 ? "Đi lại đúng thứ tự cũ, đội khách thành đội nhà." : "Đi lại như trước nhưng <b>xoay một bước</b>, để chỗ nối không đụng nhau.", n % 2 ? "Same order again, with guests at home." : "Same walk, <b>rotated one step</b> so the joints do not clash."] : [`Ngày nối: <b>${p(prev)}</b> rồi <b>${p(b.m[0])}</b>, không trùng đội.`, `At the joint: <b>${p(prev)}</b> then <b>${p(b.m[0])}</b>, no team in common.`], { b: bi, i: 0, m: b.m[0], pv: prev, all: true, lines: near ? [5] : [1, 2] }); }); }
    end(answer.length ? [`Đủ <b>${num(tot)}</b> trận, không ai đá hai ngày liền.`, `All <b>${numE(tot)}</b> matches, nobody plays two days in a row.`] : ["Danh sách rỗng <b>[ ]</b>.", "The empty list <b>[ ]</b>."], ["Mỗi trận sinh ra trong O(1): <b>O(n²)</b>.", "Each match is produced in O(1): <b>O(n²)</b>."], ["Tìm kiếm dễ kẹt? Hãy <b>dựng theo quy luật</b>, xếp vòng tròn thường giúp được.", "Search gets stuck? <b>Construct by a rule</b>; a circle often helps."], { m: null, lines: [answer.length ? 6 : 0] });
    return { answer, steps, n, B };
  },

  draw(st, g, { n, B, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const T = Array.from({ length: n }, (_, i) => i), R = n < 3 ? 50 : 78, q = ring("t", T, (v) => (st.m && st.m.includes(v) ? "g2!" : st.pv && st.pv.includes(v) ? "g1" : st.m ? "" : "g0"), { R, r: 17 }), arc = (k, [a, b], c, w, o) => { const [x1, y1] = q.at(a), [x2, y2] = q.at(b), l = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / l, uy = (y2 - y1) / l; g.line(k, x1 + ux * 19, y1 + uy * 19, x2 - ux * 22, y2 - uy * 22, { c, w, arrow: true, dash: o, layer: 2 }); };
    if (st.all) B[st.b].m.slice(1).forEach((m, i) => arc("al" + i, m, "g0", 1.6)); if (st.pv) arc("pv", st.pv, "g1", 2, true); if (st.m) arc("cu", st.m, "g2", 3.2);
    note("n", st.pv ? ["xanh lá: hôm nay; cam: hôm qua, phải nghỉ", "green: today; orange: yesterday, resting"] : st.m ? ["mũi tên: đội nhà → đội khách", "arrow: home → guest"] : ["các đội trên vòng tròn", "the teams on a circle"], { size: 13 });
    if (st.b != null) { const b = B[st.b]; note("bn", [`khoảng cách ${b.d}, ngày ${st.b * n + 1} đến ${st.b * n + n}`, `distance ${b.d}, days ${st.b * n + 1} to ${st.b * n + n}`], { size: 13, bold: true }); chips("c", b.m.map((m) => m.join("–")), (v, i) => (st.all ? (i ? "g0" : "g2!") : i === st.i ? "g2!" : i === st.i - 1 ? "g1" : i < st.i ? "" : "-"), { size: 14, h: 26, min: 42 }); }
    if (st.done) ans(answer.length ? [`${answer.length} trận`, `${answer.length} matches`] : "[ ]");
    g.text("floor", 0, y, "");
  },
};
