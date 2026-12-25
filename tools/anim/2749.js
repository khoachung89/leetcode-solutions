const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2749, Minimum Operations to Make the Integer Zero. Guess the number of operations k. The num2 part is then fixed, and what remains must be a sum of exactly k powers of two: possible when k lies between the number of 1 bits and the value itself, because a power can always be split into two halves. Viewers play, pause, step or scrub, switch language, change speed and try random small numbers, some of them negative.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [20, -9] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, -2] },
    ex1: { name: ["Không bao giờ về 0", "Zero is out of reach"], input: [5, 7] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 40), r(-15, 6)];
  },
  code: [
    ["với k = 1, 2, …, 60:", "for k = 1, 2, …, 60:"],
    ["    x = num1 − k × num2          (phải là tổng của đúng k lũy thừa của 2)", "    x = num1 − k × num2          (must be a sum of exactly k powers of 2)"],
    ["    x < k:   không được          (mỗi số hạng ít nhất là 1)", "    x < k:   impossible          (each term is at least 1)"],
    ["    số bit 1 của x ≤ k:   trả về k          (tách dần 2ⁱ thành hai nửa)", "    number of 1 bits of x ≤ k:   return k          (keep splitting 2ⁱ into halves)"],
    ["trả về −1", "return −1"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const pc = (x) => { let c = 0; while (x > 0) { c += x % 2; x = Math.floor(x / 2); } return c; }, T = []; let answer = -1, X0 = 0; for (let k = 1; k <= 60; k++) { const x = a - k * b; if (x < k) { T.push({ k, x, c: null, ok: false }); if (b >= 0) break; continue; } const c = pc(x), ok = c <= k; T.push({ k, x, c, ok }); if (ok) { answer = k; X0 = x; break; } } const sm = T.every((t) => t.x < 65536), nb = (v) => num(v), S = []; let L = []; if (answer > 0) { let x = X0, p = 1; while (x > 0) { if (x % 2) L.unshift(p); x = Math.floor(x / 2); p *= 2; } S.push([...L]); while (L.length < answer) { const i = L.findIndex((v) => v === Math.max(...L)); L.splice(i, 1, L[i] / 2, L[i] / 2); S.push([...L]); } } const sg = b < 0 ? `(${num(b)})` : num(b), sgE = b < 0 ? `(${numE(b)})` : numE(b);
    push(0, [`Đưa ${num(a)} về 0`, `Bring ${numE(a)} to 0`], [`Mỗi thao tác trừ đi <b>2ⁱ + ${sg}</b>, tự chọn i. Ít nhất mấy thao tác?`, `Each operation subtracts <b>2ⁱ + ${sgE}</b> with any i you like. How few?`], {});
    push(0, answer < 0 ? ["Không thể", "Impossible"] : [`Ít nhất ${answer} thao tác`, `At least ${answer} operation${es(answer)}`], answer < 0 ? ["Trả về <b>−1</b>.", "Return <b>−1</b>."] : sm && answer <= 8 ? [`Dùng các lũy thừa <b>${L.join(", ")}</b>.`, `Using the powers <b>${L.join(", ")}</b>.`] : ["Thứ tự trừ không quan trọng.", "The order does not matter."], { L: sm && answer > 0 && answer <= 8 ? L : null });
    push(1, ["Thử từng thao tác một?", "Try operation after operation?"], ["Mỗi bước 61 lựa chọn, giá trị lại lên xuống: <b>không bao giờ hết</b>.", "61 choices each time, and values go up and down: <b>it never ends</b>."], {});
    push(2, ["Đoán trước số thao tác k", "Guess the count k first"], [`Phần num2 luôn góp đúng <b>k × ${sg}</b>. Còn lại x phải là tổng của đúng k lũy thừa của 2.`, `The num2 part always gives <b>k × ${sgE}</b>. What remains, x, must be a sum of exactly k powers of 2.`], { lines: [0, 1] });
    const TT = T.length > 7 ? [...T.slice(0, 4), ...T.slice(-2)] : T; TT.forEach((t) => push(2, [`k = ${t.k}: x = ${nb(t.x)}`, `k = ${t.k}: x = ${numE(t.x)}`], t.c == null ? [`x nhỏ hơn ${t.k}, mà mỗi số hạng <b>ít nhất là 1</b>: không được${b >= 0 ? ". k lớn hơn chỉ tệ thêm, dừng" : ""}.`, `x is below ${t.k}, but each term is <b>at least 1</b>: impossible${b >= 0 ? ". A larger k is only worse, stop" : ""}.`] : t.ok ? [`Có <b>${t.c}</b> bit 1, không quá ${t.k}: <b>được</b>.`, `It has <b>${t.c}</b> one bit${es(t.c)}, at most ${t.k}: <b>works</b>.`] : [`Có ${t.c} bit 1, cần ít nhất <b>${t.c}</b> số hạng, mà chỉ có ${t.k}.`, `It has ${t.c} one bits and needs at least <b>${t.c}</b> terms, but there are only ${t.k}.`], { ...t, on: true, lines: t.c == null ? [0, 1, 2] : [0, 1, 3] }));
    if (answer > 0 && answer <= 8) S.slice(0, 4).forEach((q, i) => push(2, i ? ["Tách đôi số lớn nhất", "Split the largest in half"] : [`Viết ${nb(X0)} theo các bit`, `Write ${numE(X0)} by its bits`], q.length === answer ? [`Đã đủ <b>${answer}</b> số hạng.`, `That makes <b>${answer}</b> term${es(answer)}.`] : [`Mới có ${q.length} số hạng, cần <b>${answer}</b>.`, `Only ${q.length} term${es(q.length)}, we need <b>${answer}</b>.`], { L: q, lines: [3] }));
    end(answer < 0 ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Ít nhất <b>${answer}</b> thao tác.`, `At least <b>${answer}</b> operation${es(answer)}.`], ["Thử nhiều nhất 60 giá trị k: gần như <b>O(1)</b>.", "At most 60 values of k: practically <b>O(1)</b>."], ["Thứ tự không quan trọng? <b>Cố định số lần</b> rồi hỏi phần còn lại có làm được không.", "Order does not matter? <b>Fix the count</b>, then ask if the rest can be done."], { L: sm && answer > 0 && answer <= 8 ? L : null, lines: [answer < 0 ? 4 : 3] });
    return { answer, steps, a, b, sm, answer, av: num(a), aE: numE(a), bv: num(b), bE: numE(b) };
  },

  draw(st, g, { a, b, sm, answer, av, aE, bv, bE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("n", [`num1 = ${g.t([av, aE])}`, `num2 = ${g.t([bv, bE])}`], (_, i) => (i ? "g1" : "g0"), { size: 14, h: 28 });
    if (st.on && st.x < 65536) { if (st.x > 0) { const q = st.x.toString(2); note("xn", [`x viết nhị phân:`, `x in binary:`], { size: 13 }); cells("x", [...q], (v) => (v === "1" ? "g3!" : "-"), { max: 36, idx: false, h: 32 }); } note("kn", [`có ${st.k} số hạng để dùng:`, `${st.k} term${st.k === 1 ? "" : "s"} to use:`], { size: 13 }); cells("k", Array.from({ length: Math.min(st.k, 14) }, () => "●"), () => (st.ok ? "g2" : "red"), { max: 30, idx: false, h: 28 }); }
    if (st.L) { note("ln", ["tổng các lũy thừa của 2:", "a sum of powers of 2:"], { size: 13 }); chips("l", st.L.map(String), () => "g2!", { size: 14, h: 30, min: 34 }); }
    if (st.done) ans(answer < 0 ? "−1" : [`${answer} thao tác`, `${answer} operation${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
