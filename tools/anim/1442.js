const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1442, Count Triplets That Can Form Two Arrays of Equal XOR. Two parts have equal XOR exactly when the whole stretch has XOR 0, so where you cut does not matter. Such a stretch lies between two equal running XORs and offers one cut fewer than its length. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of positive numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 5, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 1, 6, 7]] },
    ex1: { name: ["Không có bộ nào", "No triplet"], input: [[1, 2, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 4))];
  },
  code: [
    ["dồn = 0,     lần[0] = 1,     tổng vị trí[0] = 0,     đếm = 0", "running = 0,     times[0] = 1,     index sum[0] = 0,     count = 0"],
    ["với t = 1, 2, …, n:     dồn = dồn ^ a[t]", "for t = 1, 2, …, n:     running = running ^ a[t]"],
    ["    mỗi vị trí s trước đó có cùng giá trị dồn:     đếm + (t − s − 1)", "    each earlier position s with the same running value:     count + (t − s − 1)"],
    ["        gộp lại:     đếm + lần[dồn] × (t − 1) − tổng vị trí[dồn]", "        all at once:     count + times[running] × (t − 1) − index sum[running]"],
    ["    lần[dồn] + 1,     tổng vị trí[dồn] + t", "    times[running] + 1,     index sum[running] + t"],
    ["trả về đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, F = [0], C = new Map([[0, 1]]), I = new Map([[0, 0]]), T = [], sm = n <= 8 && A.every((v) => v <= 99); let p = 0, answer = 0; for (let t = 1; t <= n; t++) { p ^= A[t - 1]; F.push(p); const c = C.get(p) || 0, add = c * (t - 1) - (I.get(p) || 0); answer += add; C.set(p, c + 1); I.set(p, (I.get(p) || 0) + t); if (sm) { const S = []; for (let s = 0; s < t; s++) if (F[s] === p) S.push(s); T.push({ t, p, S, add, c: answer }); } } const f0 = T.find((t) => t.S.some((s) => t.t - s >= 3)) || T.find((t) => t.S.length && t.add), sg = f0 ? [f0.S.find((s) => f0.t - s >= 3) ?? f0.S[0], f0.t] : null, seg = sg ? A.slice(sg[0], sg[1]) : [];
    push(0, ["Hai đoạn kề nhau có XOR bằng nhau", "Two adjacent parts with equal XOR"], ["Chọn một đoạn liền và cắt nó làm hai phần có số. Có mấy cách để <b>XOR hai phần bằng nhau</b>?", "Pick a consecutive stretch and cut it into two nonempty parts. In how many ways are the <b>two XORs equal</b>?"], {});
    push(0, [`Có ${num(answer)} cách`, `${numE(answer)} way${es(answer)}`], ["Mỗi cách gồm một đoạn và một chỗ cắt.", "Each way is a stretch together with a cut."], {});
    push(1, ["Thử mọi đoạn và mọi chỗ cắt?", "Try every stretch and every cut?"], ["Ba vòng lặp lồng nhau, tính lại XOR liên tục. Nhưng chỗ cắt thật ra <b>không quan trọng</b>.", "Three nested loops, recomputing XORs. But the cut, it turns out, <b>does not matter</b>."], {});
    push(2, ["Bằng nhau nghĩa là cả đoạn bằng 0", "Equal means the whole is 0"], sg ? [`x ^ y = 0 đúng khi x = y. Đoạn ${seg.join(", ")} có XOR bằng 0, nên <b>cắt ở đâu cũng được</b>: ${seg.length - 1} cách.`, `x ^ y = 0 exactly when x = y. The stretch ${seg.join(", ")} has XOR 0, so <b>any cut works</b>: ${seg.length - 1} way${es(seg.length - 1)}.`] : ["x ^ y = 0 đúng khi x = y. Vậy đoạn dài L có XOR bằng 0 thì <b>cắt ở đâu cũng được</b>: L − 1 cách.", "x ^ y = 0 exactly when x = y. So in a stretch of length L with XOR 0 <b>any cut works</b>: L − 1 ways."], { sg });
    push(2, ["Hai giá trị dồn bằng nhau", "Two equal running values"], ["Đoạn có XOR bằng 0 nằm giữa hai chỗ có <b>XOR cộng dồn bằng nhau</b>. Đi từ trái sang và tìm các giá trị trùng.", "A stretch with XOR 0 lies between two places with the <b>same running XOR</b>. Go left to right and look for repeats."], { k: 1, c: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.S.length ? [`Dồn ${t.p}: đã gặp, thêm ${t.add}`, `Running ${t.p}: seen before, add ${t.add}`] : [`Dồn ${t.p}: lần đầu gặp`, `Running ${t.p}: first time`], t.S.length ? [`${t.S.length > 1 ? "Các đoạn" : "Đoạn"} dài ${t.S.map((s) => t.t - s).join(", ")} có XOR bằng 0: thêm ${t.S.map((s) => t.t - s - 1).join(" + ")}${t.S.length > 1 ? ` = <b>${t.add}</b>` : ""}.`, `Stretch${t.S.length > 1 ? "es" : ""} of length ${t.S.map((s) => t.t - s).join(", ")} with XOR 0: add ${t.S.map((s) => t.t - s - 1).join(" + ")}${t.S.length > 1 ? ` = <b>${t.add}</b>` : ""}.`] : ["Không có đoạn nào kết thúc ở đây mà XOR bằng 0.", "No stretch ending here has XOR 0."], { k: t.t + 1, now: t.t, S: t.S, c: t.c, lines: t.S.length ? [1, 2, 3, 4] : [1, 4] })); else push(2, ["Một lượt từ trái sang", "One pass from the left"], ["Nhớ số lần gặp và tổng vị trí của mỗi giá trị.", "Keep how often and where each value occurred."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> way${es(answer)}.`], ["Một lượt với bảng băm: <b>O(n)</b>.", "One pass with a hash map: <b>O(n)</b>."], ["Thấy \"XOR hai phần bằng nhau\"? Đổi ngay thành <b>XOR cả đoạn bằng 0</b>.", "See \"two XORs are equal\"? Rewrite it at once as <b>the whole XOR is 0</b>."], { k: n + 1, c: answer, lines: [5] });
    return { answer, steps, A: sm ? A : [], F: sm ? F : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, F, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(52, (W - 44) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, P = (j) => x0 + j * u, y0 = y + 26, y1 = y0 + 52; A.forEach((v, i) => { const inn = st.sg && i >= st.sg[0] && i < st.sg[1]; g.box("a" + i, X(i), y0, u - 10, 36, { t: String(v), size: 17, bold: true, r: 7, c: inn ? "g2" : "g0", fill: "tint", on: st.now === i + 1 }); }); if (st.sg) for (let j = st.sg[0] + 1; j < st.sg[1]; j++) g.line("cu" + j, P(j), y0 - 24, P(j), y0 + 24, { c: "red", w: 2.4, dash: true, layer: 2 }); y = y0 + 28; if (st.k) { F.forEach((v, j) => { const sh = j < st.k, hit = st.S && (st.S.includes(j) || (st.now === j && st.S.length)); g.box("f" + j, P(j), y1, Math.min(34, u - 6), 30, { t: sh ? String(v) : "", size: 14.5, bold: true, r: 9, c: hit ? "g2" : sh ? "soft" : "line", fill: sh ? "tint" : "pane", dash: !sh, on: !!hit || st.now === j }); }); (st.S || []).forEach((s, q) => { const h = 12 + ((st.now - s) * 40) / n; g.line("ar" + s, P(s), y1 + 18, P(st.now), y1 + 18, { c: "g2", w: 2.6, bend: -h }); }); y = y1 + 20 + 56; chips("kc", [g.t(["đếm: ", "count: "]) + st.c], () => "g2", { size: 15.5, h: 32 }); } }
    if (st.done) ans([`${out} cách`, outE]);
    g.text("floor", 0, y, "");
  },
};
