const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2212, Maximum Points in an Archery Competition. In every ring only two amounts make sense, nothing or exactly one arrow more than Alice. Twelve rings give just 4096 plans, so try them all and put spare arrows in ring 0. Viewers play, pause, step or scrub, switch language, change speed and try random random targets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [13, [0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 4, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [9, [1, 1, 0, 1, 0, 0, 2, 1, 0, 1, 2, 0]] },
    ex1: { name: ["Rất ít mũi tên", "Very few arrows"], input: [3, [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2]] },
  },
  raw: (x) => x,
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 16), a = Array(12).fill(0); for (let z = n; z--;) a[r(0, 2) ? r(6, 11) : r(0, 11)]++; return [n, a];
  },
  code: [
    ["thắng vòng k tốn đúng Alice[k] + 1 mũi,   được k điểm", "winning ring k costs exactly Alice[k] + 1 arrows   and gives k points"],
    ["với mỗi tập vòng muốn thắng   (2^12 = 4096 tập):", "for each set of rings to win   (2^12 = 4096 sets):"],
    ["    tổng số mũi ≤ numArrows và điểm cao hơn kỷ lục:   nhớ tập này", "    total arrows ≤ numArrows and more points than the record:   remember the set"],
    ["Bob bắn theo tập đã nhớ,     mũi thừa vào vòng 0", "Bob shoots the remembered set,     spare arrows go to ring 0"],
    ["trả về cách bắn", "return the plan"],
  ],

  record([N, A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const bits = (m) => Array.from({ length: 12 }, (_, k) => (m >> k) & 1), ev = (m) => { let c = 0, s = 0; for (let k = 0; k < 12; k++) if ((m >> k) & 1) { c += A[k] + 1; s += k; } return [c, s]; }; let bs = -1, bm = 0; for (let m = 0; m < 4096; m++) { const [c, s] = ev(m); if (c <= N && s > bs) { bs = s; bm = m; } } let gm = 0, gl = N; for (let k = 11; k > 0; k--) if (A[k] + 1 <= gl) { gl -= A[k] + 1; gm |= 1 << k; } const answer = bits(bm).map((b, k) => (b ? A[k] + 1 : 0)), [bc] = ev(bm), left = N - bc; answer[0] += left; const [gc, gs] = ev(gm), sm = Math.max(N, ...A) <= 99, plan = (m) => bits(m).map((b, k) => (b ? A[k] + 1 : 0)); const om = bits(bm).reduce((q, b, k) => (b && q < 0 ? k : q), -1), xm = om >= 0 ? bm & ~(1 << om) : 0, [xc, xs] = ev(xm), hv = 4095, [hc] = ev(hv);
    push(0, ["Bob cần nhiều điểm nhất", "Bob wants the most points"], [`Vòng k đáng k điểm, và Bob phải bắn vào đó <b>nhiều hơn hẳn</b> Alice. Bob có ${num(N)} mũi tên.`, `Ring k is worth k points, and Bob needs <b>strictly more</b> arrows there than Alice. He has ${numE(N)}.`], {});
    push(0, [`Được ${bs} điểm`, `${bs} points`], ["Có thể có nhiều cách bắn cùng điểm.", "Several plans may reach the same score."], { B: sm ? answer : null, m: bits(bm), ok: true });
    push(1, ["Cứ lấy vòng điểm cao trước?", "Take the high rings first?"], gs < bs ? [`Chỉ được <b>${gs}</b> điểm, kém ${bs}. Vòng cao có thể <b>quá tốn mũi tên</b>.`, `Only <b>${gs}</b> points, below ${bs}. A high ring may <b>cost too many arrows</b>.`] : ["Lần này trùng, nhưng vòng cao có thể <b>quá tốn mũi tên</b>.", "It agrees here, but a high ring may <b>cost too many arrows</b>."], { B: sm ? plan(gm) : null, m: bits(gm), S: [gc, gs], bad: gs < bs });
    push(2, ["Mỗi vòng chỉ hai lựa chọn", "Only two choices per ring"], ["Bắn thiếu thì phí, bắn dư cũng phí. Hoặc <b>bỏ</b>, hoặc đúng <b>Alice + 1</b> mũi.", "Too few is wasted, too many is wasted. Either <b>skip</b> or shoot exactly <b>Alice + 1</b>."], { C: true, lines: [0] });
    push(2, [`12 vòng: ${num(4096)} tập`, `12 rings: ${numE(4096)} sets`], ["Thắng hay bỏ từng vòng: 2 × 2 × … × 2. Ít tới mức <b>thử hết được</b>.", "Win or skip each ring: 2 × 2 × … × 2. Few enough to <b>try them all</b>."], { C: true, lines: [1] });
    if (hc > N) push(2, ["Tập: thắng cả 12 vòng", "Set: win all 12 rings"], [`Cần ${num(hc)} mũi tên, chỉ có ${num(N)}. <b>Loại</b>.`, `It needs ${numE(hc)} arrows, we have ${numE(N)}. <b>Rejected</b>.`], { C: true, m: bits(hv), S: [hc, 66], bad: true, lines: [1, 2] });
    if (xm) push(2, [`Một tập khác: ${xs} điểm`, `Another set: ${xs} points`], [`Tốn ${num(xc)} mũi, đủ. Tạm giữ làm kỷ lục.`, `It costs ${numE(xc)}, affordable. Keep it as the record for now.`], { C: true, m: bits(xm), S: [xc, xs], ok: true, lines: [1, 2] });
    push(2, [`Tập tốt nhất: ${bs} điểm`, `The best set: ${bs} points`], [`Tốn ${num(bc)} trong ${num(N)} mũi. Không tập nào đủ mũi tên mà hơn điểm.`, `It costs ${numE(bc)} of ${numE(N)}. No affordable set scores more.`], { C: true, m: bits(bm), S: [bc, bs], ok: true, lines: [1, 2] });
    push(2, left ? [`Thừa ${num(left)} mũi: vào vòng 0`, `${numE(left)} spare: into ring 0`] : ["Vừa hết mũi tên", "No arrows left over"], left ? ["Đề bắt dùng hết. Vòng 0 không có điểm nên không ảnh hưởng gì.", "All arrows must be used. Ring 0 gives no points, so it changes nothing."] : ["Nếu thừa thì bắn vào vòng 0, không ảnh hưởng điểm.", "Spare ones would go to ring 0 without changing the score."], { B: sm ? answer : null, m: bits(bm), ok: true, z: left > 0, lines: [3] });
    end([`Bob được <b>${bs}</b> điểm.`, `Bob scores <b>${bs}</b>.`], ["4096 tập × 12 vòng: <b>hằng số</b>, không phụ thuộc số mũi tên.", "4096 sets × 12 rings: <b>constant</b>, whatever the number of arrows."], ["Chỉ khoảng 12 món đồ? <b>Thử mọi tập con</b>.", "Only a dozen items? <b>Try every subset</b>."], { B: sm ? answer : null, m: bits(bm), ok: true, lines: [4] });
    return { answer, steps, A, N, sm, bs0: bs, answer };
  },

  draw(st, g, { A, N, sm, bs0 }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều mũi tên để vẽ)", "(too many arrows to draw)"]); else { const sw = 46, cw = Math.min(34, (W - sw - 4) / 12), x0 = W / 2 - (sw + cw * 12) / 2 + sw, X = (k) => x0 + (k + 0.5) * cw, y0 = y + 12, y1 = y0 + 32, y2 = y1 + 38, y3 = y2 + 0; const lb = (k, Y, t) => g.text("l" + k, x0 - sw / 2, Y, t, { size: 12, c: "soft" }); lb(0, y0, ["vòng", "ring"]); lb(1, y1, "Alice"); lb(2, y2, st.C ? ["tốn", "cost"] : "Bob"); for (let k = 0; k < 12; k++) { const on = st.m && st.m[k], c = st.bad ? "red" : "g2"; g.text("r" + k, X(k), y0, String(k), { size: 13, bold: true, c: on ? c : "ink" }); g.box("a" + k, X(k), y1, cw - 3, 30, { t: String(A[k]), size: 13.5, bold: true, r: 5, c: "g1", fill: A[k] ? "tint" : "pane" }); const v = st.C ? A[k] + 1 : st.B ? st.B[k] : ""; g.box("b" + k, X(k), y2, cw - 3, 30, { t: String(v), size: 13.5, bold: true, r: 5, c: on ? c : st.z && k === 0 ? "g3" : st.C ? "g0" : "line", ink: on || st.C || v ? undefined : "soft", fill: on || (st.z && k === 0) ? "tint" : v === "" ? "none" : "pane", dash: v === "", on: !!on || (st.z && k === 0) }); } y = y2 + 26; if (st.S) chips("s", [[`${st.S[0]} / ${N} mũi`, `${st.S[0]} / ${N} arrows`], [`${st.S[1]} điểm`, `${st.S[1]} points`]], (_, i) => (st.bad ? (i ? "red" : st.S[0] > N ? "red!" : "red") : i ? "g2!" : "g2"), { size: 14, h: 27 }); }
    if (st.done) ans([`${bs0} điểm`, `${bs0} points`]);
    g.text("floor", 0, y, "");
  },
};
