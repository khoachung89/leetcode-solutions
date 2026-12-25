const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4044, Count Good Cyclic Rotations. Lay the numbers on a ring: every rotation is a half circle starting somewhere. When the start moves by one, one number leaves the half and one enters, and only its sum matters. Viewers play, pause, step or scrub, switch language, change speed and try random rings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 6]] },
    ex1: { name: ["Một số rất lớn", "One large number"], input: [[1, 9, 1, 1, 1, 1, 2, 3]] },
    ex2: { name: ["Luôn hòa", "Always a tie"], input: [[1, 2, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(2 * r(2, 4), () => r(1, 9))];
  },
  code: [
    ["tổng = tổng(nums), nửa = tổng n/2 số đầu", "total = sum(nums), half = sum of the first n/2 numbers"],
    ["với mỗi điểm bắt đầu r = 0 … n − 1:", "for each start r = 0 … n − 1:"],
    ["    nếu 2·nửa > tổng: đếm += 1", "    if 2·half > total: count += 1"],
    ["    nửa += nums[(r + n/2) mod n] − nums[r]", "    half += nums[(r + n/2) mod n] − nums[r]"],
    ["return đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, h = n / 2, T = A.reduce((a, b) => a + b, 0); let w = A.slice(0, h).reduce((a, b) => a + b, 0), answer = 0; const log = []; for (let r = 0; r < n; r++) { const ok = 2 * w > T; if (ok) answer++; if (n < 30) log.push({ r, w, ok, tot: answer, out: r ? A[r - 1] : 0, inn: r ? A[(r - 1 + h) % n] : 0 }); w += A[(r + h) % n] - A[r]; }
    push(0, ["Xoay vòng rồi chia đôi", "Rotate, then split in half"], ["Đặt các số lên một vòng tròn. Mỗi phép xoay là chọn <b>chỗ bắt đầu</b>: nửa vòng từ đó là nửa đầu, còn lại là nửa sau.", "Put the numbers on a ring. A rotation is a <b>starting place</b>: the half ring from there is the first half, the rest is the second."], { r: 0 });
    push(0, ["Nửa đầu phải lớn hơn hẳn", "The first half must be larger"], [`Có <b>${num(answer)}</b> phép xoay như vậy trong ${num(n)} phép.`, `<b>${numE(answer)}</b> of the ${numE(n)} rotations qualify.`], { r: 0 });
    push(1, ["Mỗi phép xoay cộng lại hai nửa?", "Add up both halves each time?"], ["100.000 phép xoay × 100.000 số: <b>10 tỉ</b> phép cộng.", "100,000 rotations × 100,000 numbers: <b>10 billion</b> additions."], { r: 0 });
    push(2, ["Chỉ cần tổng của một nửa", "One half is enough"], [`Tổng cả vòng luôn là ${num(T)}. Nửa đầu thắng khi <b>2 × nửa đầu > ${num(T)}</b>.`, `The whole ring always sums to ${numE(T)}. The first half wins when <b>2 × first half > ${numE(T)}</b>.`], { r: 0, lines: [0, 2] });
    log.forEach((l) => push(2, [`Bắt đầu ở ${l.r}: nửa đầu ${l.w}${l.ok ? ", thắng" : ""}`, `Start at ${l.r}: first half ${l.w}${l.ok ? ", wins" : ""}`], [`${l.r ? `Bỏ ${l.out}, thêm ${l.inn}. ` : ""}2 × ${l.w} = ${2 * l.w} ${l.ok ? ">" : 2 * l.w === T ? "=" : "<"} ${T}. Đã đếm <b>${l.tot}</b>.`, `${l.r ? `Drop ${l.out}, add ${l.inn}. ` : ""}2 × ${l.w} = ${2 * l.w} ${l.ok ? ">" : 2 * l.w === T ? "=" : "<"} ${T}. Count: <b>${l.tot}</b>.`], { ...l, l: true, lines: l.r ? [1, 2, 3] : [0, 1, 2] }));
    end([`Có <b>${num(answer)}</b> phép xoay tốt.`, `<b>${numE(answer)}</b> good rotation${es(answer)}.`], ["Mỗi bước một phép cộng, một phép trừ: <b>O(n)</b>.", "One addition and one subtraction per step: <b>O(n)</b>."], ["Xoay mảng thực ra là <b>trượt một cửa sổ trên vòng tròn</b>. Bỏ một, thêm một là đủ.", "Rotating is really <b>sliding a window on a ring</b>. Drop one, add one."], { r: n < 30 ? log.find((l) => l.ok)?.r ?? 0 : 0, lines: [4] });
    return { answer, steps, A, n, T };
  },

  draw(st, g, { A, n, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const h = n / 2, inn = (i) => (i - st.r + n) % n < h, q = ring("a", A, (v, i) => (inn(i) ? "g2" : "g1") + (i === st.r ? "!" : ""), { R: 82 }), s = A.reduce((a, v, i) => a + (inn(i) ? v : 0), 0);
    const [a, b] = q.at(st.r - .5, 112), [c, d] = q.at(st.r + h - .5, 112), [a2, b2] = q.at(st.r - .5, 40), [c2, d2] = q.at(st.r + h - .5, 40); g.line("d1", a2, b2, a, b, { c: "red", w: 3, dash: true }); g.line("d2", c2, d2, c, d, { c: "red", w: 3, dash: true });
    g.text("s", W / 2, q.cy - 9, s, { size: 20, bold: true, c: "g2" }); g.text("t", W / 2, q.cy + 13, T - s, { size: 20, bold: true, c: "g1" }); y += 4;
    note("lg", ["xanh lá: nửa đầu, viền đậm: chỗ bắt đầu", "green: first half, thick edge: the start"]);
    if (st.l) chips("c", [st.ok ? ["nửa đầu lớn hơn", "first half is larger"] : ["không lớn hơn", "not larger"], [`đếm ${st.tot}`, `count ${st.tot}`]], (v, i) => (i ? "" : st.ok ? "g2" : "red"));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
