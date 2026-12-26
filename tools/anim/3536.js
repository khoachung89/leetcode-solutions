const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3536, Maximum Product of Two Digits. No digit is negative, so the best product comes from the two largest digits, repeats included. Peel the digits off from the right and keep the largest and the second largest. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 3 to 6 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [27573] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [124] },
    ex1: { name: ["Chỉ một chữ số khác 0", "Only one digit above 0"], input: [3000] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(100, 999999)];
  },
  code: [
    "best = second = 0",
    "while n > 0:",
    "    d = n % 10",
    "    n //= 10",
    "    if d >= best:",
    "        best, second = d, best",
    "    elif d > second:",
    "        second = d",
    "return best * second",
  ],

  record([N]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = String(N).split("").map(Number), n = D.length; let answer = 0, P = [0, 1]; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (D[i] * D[j] > answer) { answer = D[i] * D[j]; P = [i, j]; }
    const S = []; let b = 0, s = 0, bi = -1, si = -1; for (let i = n - 1; i >= 0; i--) { const d = D[i], q = { i, d, ob: b, os: s, t: d >= b ? 1 : d > s ? 2 : 0 }; if (q.t === 1) { s = b; si = bi; b = d; bi = i; } else if (q.t === 2) { s = d; si = i; } S.push({ ...q, b, s, bi, si }); }
    if (b * s !== answer) throw new Error("top two differs from trying every pair");
    const U = [...new Set(D)].sort((x, z) => z - x), dis = U.length > 1 ? U[0] * U[1] : -1, adj = Math.max(...D.slice(1).map((d, i) => d * D[i])), same = b === s && dis >= 0 && dis !== answer;
    push(0, ["Chọn hai chữ số để nhân", "Pick two digits to multiply"], ["Hai chữ số phải ở <b>hai vị trí khác nhau</b>, nhưng giá trị có thể bằng nhau. Tìm tích lớn nhất.", "The digits must sit at <b>two different places</b>, but their values may be equal. Find the largest product."], { i: n });
    push(0, [`${b} × ${s} = ${answer}`, `${b} × ${s} = ${answer}`], ["Hai chữ số tô xanh cho tích lớn nhất.", "The two green digits give the largest product."], { i: n, win: [bi, si] });
    push(1, same ? ["Lấy hai giá trị khác nhau?", "Take two different values?"] : adj !== answer ? ["Chỉ thử hai chữ số đứng cạnh nhau?", "Try only neighbouring digits?"] : ["Thử mọi cặp?", "Try every pair?"], same ? [`Hai giá trị lớn nhất khác nhau là ${U[0]} và ${U[1]}: ${U[0]} × ${U[1]} = <b>${dis}</b>, thua ${answer}. Chữ số ${b} có <b>hai bản</b>, dùng được cả hai.`, `The two largest distinct values are ${U[0]} and ${U[1]}: ${U[0]} × ${U[1]} = <b>${dis}</b>, less than ${answer}. There are <b>two copies</b> of ${b}, and both may be used.`] : adj !== answer ? [`Tốt nhất chỉ được <b>${adj}</b>, thua ${answer}. Hai chữ số không cần đứng cạnh nhau.`, `The best of those is only <b>${adj}</b>, less than ${answer}. The digits need not be neighbours.`] : ["Vẫn ra đúng, nhưng phải xét mọi cặp vị trí. Ta chỉ cần nhìn mỗi chữ số <b>một lần</b>.", "It works, but looks at every pair of places. We need to see each digit only <b>once</b>."], { i: n, bad: same ? [D.indexOf(U[0]), D.indexOf(U[1])] : [] });
    push(1, ["Thừa số càng lớn, tích càng lớn", "Larger factors, larger product"], ["Không có chữ số âm, nên chỉ cần <b>chữ số lớn nhất</b> và <b>lớn thứ hai</b>. Giữ hai ô nhớ là đủ.", "No digit is negative, so only the <b>largest</b> and the <b>second largest</b> matter. Two memory slots are enough."], { i: n });
    push(2, ["Hai ô nhớ bắt đầu bằng 0", "Both slots start at 0"], ["Bóc chữ số từ bên phải: lấy n % 10, rồi bỏ nó bằng n // 10.", "Peel digits off from the right: take n % 10, then drop it with n // 10."], { i: n, m: 1, b: 0, s: 0, bi: -1, si: -1, lines: [0] });
    for (const q of S) push(2, q.t === 1 ? [`${q.d} ≥ ${q.ob}: lớn nhất mới`, `${q.d} ≥ ${q.ob}: the new largest`] : q.t === 2 ? [`${q.os} < ${q.d} < ${q.ob}: lớn thứ hai mới`, `${q.os} < ${q.d} < ${q.ob}: the new second`] : [`${q.d} ≤ ${q.os}: bỏ qua`, `${q.d} ≤ ${q.os}: skip it`], q.t === 1 ? [`Số ${q.ob} cũ lùi xuống ô <b>lớn thứ hai</b>.${q.d === q.ob && q.d ? " Bằng nhau cũng tính là hai bản." : ""}`, `The old ${q.ob} moves down to the <b>second</b> slot.${q.d === q.ob && q.d ? " Equal digits count as two copies." : ""}`] : q.t === 2 ? [`Thua ${q.ob} nhưng hơn ${q.os}, nên chỉ thay ô <b>lớn thứ hai</b>.`, `Below ${q.ob} but above ${q.os}, so it only replaces the <b>second</b> slot.`] : ["Không lớn hơn ô nào.", "It beats neither slot."], { i: q.i, m: 1, b: q.b, s: q.s, bi: q.bi, si: q.si, t: q.t, lines: q.t === 1 ? [1, 2, 3, 4, 5] : q.t === 2 ? [1, 2, 3, 4, 6, 7] : [1, 2, 3, 4, 6] });
    push(2, ["Hết chữ số: nhân hai ô", "No digits left: multiply the slots"], [`${b} × ${s} = <b>${answer}</b>.`, `${b} × ${s} = <b>${answer}</b>.`], { i: -1, m: 1, b, s, bi, si, win: [bi, si], lines: [8] });
    end([`Tích lớn nhất là <b>${answer}</b>.`, `The largest product is <b>${answer}</b>.`], ["Mỗi chữ số xem một lần: <b>O(số chữ số)</b>, chỉ hai ô nhớ.", "Each digit is seen once: <b>O(number of digits)</b>, with only two slots."], ["Chỉ cần <b>hai cái lớn nhất</b>? Giữ hai biến, khỏi sắp xếp. Nhớ dùng <b>≥</b> hoặc cách tương đương để không mất bản trùng.", "Need only the <b>two largest</b>? Keep two variables, no sorting. Make sure that <b>equal values</b> are not lost."], { i: -1, m: 1, b, s, bi, si, win: [bi, si] });
    return { answer, steps, D };
  },

  draw(st, g, { D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const win = st.win || [], bad = st.bad || [], R = cells("d", D, (v, i) => (win.includes(i) ? "g2#" : bad.includes(i) ? "red#" : i === st.i ? "g1!" : st.m && i > st.i && st.i < D.length ? "line" : "g0"), { max: 54, h: 42, size: 22, idx: false });
    y += 12;
    if (st.m) { const w = Math.min(140, W / 2 - 14); [[st.b, st.bi, ["lớn nhất", "largest"], 1], [st.s, st.si, ["lớn thứ hai", "second"], 2]].forEach(([v, i, h, t], k) => { const x = W / 2 + (k ? 1 : -1) * (w / 2 + 6); g.text("h" + k, x, y + 6, h, { size: 14 }); g.box("sl" + k, x, y + 40, w, 44, { t: "", r: 8, c: win.length ? "g2" : st.t === t || (st.t === 1 && k) ? "g1" : "line", fill: "pane", on: st.t === t }); g.text(i < 0 ? "z" + k : "v" + i, x, y + 40, v, { size: 22, bold: true, c: "ink" }); }); y += 74; }
    if (st.done) ans(`${st.b} × ${st.s} = ${answer}`);
    g.text("floor", 0, y, "");
  },
};
