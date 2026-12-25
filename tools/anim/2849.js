const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2849, Determine if a Cell Is Reachable at a Given Time. Squares spread out in rings, one ring per second, so the least time is the larger of the two gaps. Spare seconds can always be burned on a detour, with one single exception: start equals goal and exactly one second. Viewers play, pause, step or scrub, switch language, change speed and try random two nearby cells and a small t.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2, 2, 6, 4, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 1, 7, 3, 3] },
    ex1: { name: ["Cùng một ô, 1 giây", "Same cell, 1 second"], input: [1, 1, 1, 1, 1] },
    ex2: { name: ["Cùng một ô, 3 giây", "Same cell, 3 seconds"], input: [1, 1, 1, 1, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 6), r(1, 5), r(1, 6), r(1, 5), r(0, 8)];
  },
  code: [
    ["d = max(|fx − sx|,   |fy − sy|)          (đi chéo giảm cả hai)", "d = max(|fx − sx|,   |fy − sy|)          (a diagonal step shrinks both)"],
    ["d = 0:   trả về t ≠ 1          (không được đứng yên)", "d = 0:   return t ≠ 1          (standing still is not allowed)"],
    ["trả về t ≥ d          (thừa giây thì đi vòng)", "return t ≥ d          (spare seconds go into a detour)"],
  ],

  record([a, b, c, e, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ux = Math.abs(c - a), uy = Math.abs(e - b), d = Math.max(ux, uy), answer = d === 0 ? t !== 1 : t >= d, sm = ux <= 6 && uy <= 6 && t <= 12, P = [[a, b]]; if (sm && answer) { let x = a, z = b, left = t - d; const go = (p, q) => { x += p; z += q; P.push([x, z]); }, S = []; let h = c - a, v = e - b; while (h || v) { const p = Math.sign(h), q = Math.sign(v); S.push([p, q]); h -= p; v -= q; } if (d === 0 && left % 2) { go(1, 0); go(0, 1); go(-1, -1); left -= 3; } while (left >= 2) { go(1, left % 4 < 2 ? 1 : 0); go(-1, left % 4 < 2 ? -1 : 0); left -= 2; } if (left === 1 && S.length) { const [p, q] = S.shift(); if (p && q) { go(p, 0); go(0, q); } else if (p) { go(0, 1); go(p, -1); } else { go(1, 0); go(-1, q); } } S.forEach((s) => go(...s)); }
    const yes = answer ? ["được", "yes"] : ["không được", "no"];
    push(0, [`Đứng đúng ở đích sau ${num(t)} giây?`, `On the goal after exactly ${numE(t)} second${es(t)}?`], ["Mỗi giây <b>bắt buộc</b> bước sang một trong 8 ô kề, kể cả ô chéo.", "Every second you <b>must</b> step to one of the 8 neighbours, diagonals included."], {});
    push(0, answer ? ["Được", "Yes, it can be done"] : ["Không được", "No, it cannot be done"], [`Lệch ngang <b>${num(ux)}</b>, lệch dọc <b>${num(uy)}</b>.`, `The gap is <b>${numE(ux)}</b> across and <b>${numE(uy)}</b> up or down.`], {});
    push(1, ["Mô phỏng từng giây?", "Simulate every second?"], ["Tọa độ và t tới <b>1.000.000.000</b>: không thể.", "Coordinates and t reach <b>1,000,000,000</b>: impossible."], {});
    push(2, [`Nhanh nhất là ${num(d)} giây`, `The fastest is ${numE(d)} second${es(d)}`], d ? [`Bước chéo giảm <b>cả hai</b> khoảng lệch, nên chỉ cần max(${num(ux)}, ${num(uy)}) = <b>${num(d)}</b>.`, `A diagonal step shrinks <b>both</b> gaps, so only max(${numE(ux)}, ${numE(uy)}) = <b>${numE(d)}</b> matters.`] : ["Đích trùng với xuất phát.", "The goal is the start itself."], { s: 0, lines: [0] });
    if (sm) for (let s = 1; s <= Math.min(d, Math.max(t, 1)); s++) push(2, [`Sau ${s} giây: vòng thứ ${s}`, `After ${s} second${es(s)}: ring ${s}`], s === d ? ["Vòng này <b>chạm tới đích</b>.", "This ring <b>touches the goal</b>."] : s === t ? ["Hết giờ mà chưa tới đích.", "Time is up before the goal."] : ["Số trong ô là số giây ít nhất để tới đó.", "Each cell shows the fewest seconds to get there."], { s, lines: [0] });
    push(2, d === 0 ? (t === 1 ? ["1 giây: buộc phải rời ô", "1 second: you must leave"] : t === 0 ? ["0 giây: đang ở đích", "0 seconds: already there"] : [`${num(t)} giây: đi rồi về`, `${numE(t)} seconds: out and back`]) : t < d ? [`${num(t)} < ${num(d)}: không kịp`, `${numE(t)} < ${numE(d)}: too late`] : t === d ? ["Vừa khít giờ", "Exactly in time"] : [`Dư ${num(t - d)} giây: đi vòng`, `${numE(t - d)} spare second${es(t - d)}: a detour`], d === 0 ? (t === 1 ? ["Không được đứng yên, nên giây thứ nhất <b>chắc chắn ở ô khác</b>.", "Standing still is not allowed, so after one second you are <b>surely elsewhere</b>."] : t === 0 ? ["Không cần đi bước nào.", "No step is needed."] : ["Số giây chẵn thì ra rồi về; lẻ thì thêm một <b>vòng tam giác</b> 3 bước.", "Even: step out and back; odd: add a <b>triangle</b> of 3 steps."]) : t < d ? ["Mỗi giây chỉ tiến được một vòng.", "Each second gains only one ring."] : t === d ? ["Đi thẳng đường ngắn nhất.", "Take the shortest way."] : ["Ra ô kề rồi quay lại tốn 2 giây; bẻ một bước làm hai tốn thêm 1 giây. Dư bao nhiêu cũng <b>tiêu hết được</b>.", "Out and back burns 2 seconds; splitting one step burns 1. Any surplus <b>can be used up</b>."], { s: d, path: sm && answer, lines: d ? [2] : [1] });
    end([`Kết luận: <b>${yes[0]}</b>.`, `Verdict: <b>${yes[1]}</b>.`], ["Vài phép tính: <b>O(1)</b>.", "A few operations: <b>O(1)</b>."], ["Công thức đơn giản? Luôn thử trường hợp <b>đích trùng xuất phát</b>.", "A simple formula? Always test the case <b>goal equals start</b>."], { s: d, path: sm && answer, lines: d ? [2] : [1] });
    return { answer, steps, a, b, c, e, t, P, sm, answer, tv: num(t), tE: numE(t), dv: num(d), dE: numE(d) };
  },

  draw(st, g, { a, b, c, e, t, P, sm, answer, tv, tE, dv, dE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(khoảng cách quá lớn để vẽ)", "(distance too large to draw)"]); else { const xs = [...P.map((p) => p[0]), a, c], zs = [...P.map((p) => p[1]), b, e], x0 = Math.min(...xs) - 1, x1 = Math.max(...xs) + 1, z0 = Math.min(...zs) - 1, z1 = Math.max(...zs) + 1, nx = x1 - x0 + 1, nz = z1 - z0 + 1, u = Math.min(38, (W - 16) / nx), lx = (W - u * nx) / 2, ty = y, PX = (x) => lx + (x - x0 + 0.5) * u, PY = (z) => ty + (z1 - z + 0.5) * u; for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) { const q = Math.max(Math.abs(x - a), Math.abs(z - b)), S = x === a && z === b, F = x === c && z === e, on = st.s != null && q <= st.s && !st.path; g.box(`c${x}_${z}`, PX(x), PY(z), u - 4, u - 4, { t: on && q ? String(q) : "", size: 13, ...look(F ? "g2!" : S ? "g0!" : on ? (q === st.s ? "g1" : "g4") : "") }); } if (st.path) { for (let i = 1; i < P.length; i++) { const p = P[i - 1], q = P[i]; g.line("p" + i, PX(p[0]), PY(p[1]), PX(q[0]), PY(q[1]), { c: "g1", w: 2.8, arrow: true, layer: 2, bend: 5 }); } } y = ty + nz * u + 4; note("nn", a === c && b === e ? ["ô lục: xuất phát, cũng là đích", "green: the start, also the goal"] : ["xanh: xuất phát; lục: đích", "blue: start; green: goal"], { size: 12.5 }); }
    chips("z", [[`t = ${tv}`, `t = ${tE}`], ...(st.s != null ? [[`ít nhất ${dv} giây`, `at least ${dE} s`]] : [])], (_, i) => (i ? "g1" : "soft"), { size: 13 });
    if (st.done) ans(answer ? ["được", "yes"] : ["không được", "no"]);
    g.text("floor", 0, y, "");
  },
};
