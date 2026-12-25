const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3732, Maximum Product of Three Elements After One Replacement. The replaced element becomes one factor of size 100,000 with whichever sign we need. So signs no longer matter, and the other two factors are simply the two largest absolute values. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -6, 2, 5, -4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-5, 7, 0]] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-4, -2, -1, -3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(-9, 9))];
  },
  code: [
    ["a = b = 0   (hai trị tuyệt đối lớn nhất)", "a = b = 0   (the two largest absolute values)"],
    ["với mỗi số x:", "for each number x:"],
    ["    nếu |x| > a:   b = a,   a = |x|", "    if |x| > a:   b = a,   a = |x|"],
    ["    ngược lại nếu |x| > b:   b = |x|", "    otherwise if |x| > b:   b = |x|"],
    ["return a · b · 100000", "return a · b · 100000"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let a = 0, b = 0, ia = -1, ib = -1; const L = []; for (let i = 0; i < n; i++) { const v = Math.abs(A[i]); let k = 0; if (v > a) { b = a; ib = ia; a = v; ia = i; k = 1; } else if (v > b) { b = v; ib = i; k = 2; } L.length < 12 && L.push({ i, v, k, a, b, ia, ib }); } const answer = a * b * 100000; if (ia < 0) ia = 0; if (ib < 0) ib = ia ? 0 : 1; const rp = [0, 1, 2].find((i) => i !== ia && i !== ib), neg = A[ia] * A[ib] < 0, m = (v) => num(v).replace("-", "−"), e = (v) => numE(v).replace("-", "−"), p = (v, f) => (v < 0 ? `(${f(v)})` : f(v)), so = [...A].sort((x, y) => y - x), old = Math.max(so[0] * so[1], so[n - 1] * so[n - 2]);
    push(0, ["Thay một số rồi nhân ba số", "Replace one, then multiply three"], ["Bắt buộc thay đúng một phần tử bằng một số trong <b>[−100.000, 100.000]</b>. Muốn tích ba phần tử lớn nhất.", "Exactly one element must become a number in <b>[−100,000, 100,000]</b>. Maximize a product of three."], {});
    push(0, [`Lớn nhất: ${m(answer)}`, `The largest: ${e(answer)}`], [`${p(A[ia], m)} · ${p(A[ib], m)} · ${neg ? "(−100.000)" : "100.000"}, thay ở vị trí ${rp}.`, `${p(A[ia], e)} · ${p(A[ib], e)} · ${neg ? "(−100,000)" : "100,000"}, replacing place ${rp}.`], { ia, ib, rp, v: neg ? -100000 : 100000 });
    push(1, ["Lấy hai số lớn nhất nhân 100.000?", "Two largest numbers times 100,000?"], so[0] * so[1] < a * b ? [`Bỏ sót số âm. ${p(so[0], m)} · ${p(so[1], m)} = ${m(so[0] * so[1])}, trong khi <b>${m(a * b)}</b> mới là độ lớn tốt nhất.`, `It misses negatives. ${p(so[0], e)} · ${p(so[1], e)} = ${e(so[0] * so[1])}, while the best size is <b>${e(a * b)}</b>.`] : ["Lần này đúng, nhưng sẽ <b>bỏ sót số âm lớn</b> khi có chúng.", "Right this time, but it <b>misses large negatives</b> when they occur."], {});
    push(1, ["Thử mọi phần tử, mọi giá trị?", "Try every element and value?"], ["100.000 vị trí nhân 200.001 giá trị, lại còn chọn bộ ba: <b>quá nhiều</b>.", "100,000 places times 200,001 values, then choosing triples: <b>far too many</b>."], {});
    push(2, ["Dấu không còn quan trọng", "Signs stop mattering"], ["Số thay vào do ta chọn: tích hai số kia âm thì chọn <b>−100.000</b>, dương thì chọn <b>100.000</b>.", "We choose the new number: <b>−100,000</b> if the other two multiply to a negative, <b>100,000</b> otherwise."], { ab: true, lines: [] });
    push(2, ["Chỉ cần hai trị tuyệt đối lớn nhất", "Just the two largest absolute values"], ["Mảng có ít nhất 3 số nên <b>luôn còn một vị trí khác</b> để thay.", "With at least 3 elements there is <b>always another place</b> to replace."], { ab: true, t: 0, a: 0, b: 0, lines: [0] });
    L.slice(0, 10).forEach((q) => push(2, [`|${m(A[q.i])}| = ${m(q.v)}`, `|${e(A[q.i])}| = ${e(q.v)}`], q.k === 1 ? ["<b>Lớn nhất tới giờ</b>. Số lớn nhất cũ lùi xuống thứ nhì.", "<b>The largest so far</b>. The old largest becomes second."] : q.k === 2 ? ["Lớn hơn số thứ nhì: <b>thay chỗ nó</b>.", "Above the second: <b>it takes that spot</b>."] : ["Không lớn hơn hai số đang giữ.", "Not above the two we hold."], { ab: true, t: q.i + 1, at: q.i, a: q.a, b: q.b, ia: q.ia, ib: q.ib, lines: q.k === 1 ? [1, 2] : q.k === 2 ? [1, 3] : [1] }));
    push(2, [`Thay vị trí ${rp} bằng ${neg ? "−100.000" : "100.000"}`, `Replace place ${rp} by ${neg ? "−100,000" : "100,000"}`], [`${p(A[ia], m)} · ${p(A[ib], m)} = ${m(A[ia] * A[ib] + 0)} nên chọn dấu ${neg ? "<b>âm</b>" : "<b>dương</b>"}. Tích: <b>${m(answer)}</b>.`, `${p(A[ia], e)} · ${p(A[ib], e)} = ${e(A[ia] * A[ib] + 0)}, so take the ${neg ? "<b>negative</b>" : "<b>positive</b>"} one. Product: <b>${e(answer)}</b>.`], { ia, ib, rp, v: neg ? -100000 : 100000, a, b, lines: [4] });
    end([`Tích lớn nhất: <b>${m(answer)}</b>.`, `The largest product: <b>${e(answer)}</b>.`], ["Một lượt duyệt, nhớ hai số: <b>thời gian tuyến tính</b>.", "One pass with two values: <b>linear time</b>."], ["Được tự chọn một thừa số? Dùng nó để <b>sửa dấu</b>, còn lại chỉ xét độ lớn.", "One factor is yours to choose? Let it <b>fix the sign</b>; only sizes remain."], { ia, ib, rp, v: neg ? -100000 : 100000, lines: [4] });
    return { answer, steps, A, n, mx: Math.max(1, ...A.map(Math.abs)), Z: [m(answer), e(answer)] };
  },

  draw(st, g, { A, n, mx, Z }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"), c = Math.min(50, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, H = 58, mid = y + H + 4;
    A.forEach((v, i) => { const rp = i === st.rp, u = rp ? (st.v < 0 ? -1.12 : 1.12) * mx : st.ab ? Math.abs(v) : v, h = Math.max(4, (Math.abs(u) / mx) * (H - 8)), hit = i === st.ia || i === st.ib; g.box("b" + i, X(i), u < 0 ? mid + h / 2 : mid - h / 2, c - 9, h, { r: 4, ...look(rp ? "g3#" : (hit ? "g2" : st.t != null && i >= st.t ? "" : v < 0 ? "g1" : "g0") + (i === st.at || (hit && st.rp != null) ? "!" : "")) }); }); g.line("ax", X(0) - c / 2, mid, X(n - 1) + c / 2, mid, { c: "line", w: 2, layer: 2 });
    y = mid + (st.ab ? 14 : H + 8); A.forEach((v, i) => g.text("v" + i, X(i), y + 4, i === st.rp ? (st.v < 0 ? "−10⁵" : "10⁵") : st.ab ? `|${M(v)}|` : M(v), { size: 15, bold: true, c: i === st.rp ? "g3" : "ink" })); y += 18;
    note("n", st.ab ? ["độ cao = trị tuyệt đối", "height = absolute value"] : st.rp != null ? ["tím: số thay vào (vẽ thu nhỏ); xanh lá: hai số giữ lại", "purple: the new number (not to scale); green: the two kept"] : ["xanh: dương hoặc 0; cam: âm", "blue: positive or 0; orange: negative"], { size: 13 }); if (st.a != null) chips("s", [`a = ${st.a}`, `b = ${st.b}`], () => "g2"); if (st.done) ans(Z);
    g.text("floor", 0, y, "");
  },
};
