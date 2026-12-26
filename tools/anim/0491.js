const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 491, Non-decreasing Subsequences. Grow the sequence one number at a time, never downwards. At each spot try every value only once, the first time it is met, and no duplicate is ever built. Viewers play, pause, step or scrub, switch language, change speed and try random three to five numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 6, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 6, 7, 7]] },
    ex1: { name: ["Chỉ toàn giảm", "Only falling"], input: [[3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => r(1, 5))];
  },
  code: [
    ["thử(bắt đầu):", "try(start):"],
    ["    dãy có từ 2 số:     ghi lại", "    sequence has 2 or more:     write it down"],
    ["    đã thử = tập rỗng          (riêng cho chỗ này)", "    tried = empty set          (for this spot only)"],
    ["    với i = bắt đầu … cuối:", "    for i = start … end:"],
    ["        A[i] < số cuối của dãy, hoặc đã thử:     bỏ qua", "        A[i] < last of the sequence, or tried:     skip"],
    ["        thêm A[i],     thử(i + 1),     bỏ A[i] ra", "        add A[i],     try(i + 1),     take A[i] out"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = [], N = [{ p: -1, path: [], ix: [] }]; let cut = 0; (function go(s, path, ix, me) { if (path.length >= 2) answer.push([...path]); const u = new Set(); for (let i = s; i < n; i++) { if (path.length && A[i] < path.at(-1)) { cut++; continue; } if (u.has(A[i])) { N.push({ p: me, path: [...path, A[i]], ix: [...ix, i], dup: 1 }); continue; } u.add(A[i]); N.push({ p: me, path: [...path, A[i]], ix: [...ix, i] }); go(i + 1, [...path, A[i]], [...ix, i], N.length - 1); } })(0, [], [], 0); const m = N.length, sm = m <= 17 && n <= 8, tot = answer.length, raw = (() => { let c = 0; for (let k = 0; k < 2 ** n; k++) { let last = -Infinity, len = 0, ok = 1; for (let i = 0; i < n && ok; i++) if ((k >> i) & 1) { if (A[i] < last) ok = 0; last = A[i]; len++; } if (ok && len > 1) c++; } return c; })();
    push(0, ["Mọi dãy con không giảm", "All sequences that never fall"], ["Lấy từ <b>hai số</b> trở lên, giữ thứ tự, số sau không nhỏ hơn số trước. Mỗi dãy chỉ ghi <b>một lần</b>.", "Take <b>two numbers</b> or more, keep the order, no number below the one before. Each sequence is listed <b>once</b>."], { k: 0 });
    push(0, [`Có ${num(tot)} dãy`, tot === 1 ? "There is 1 sequence" : `There are ${numE(tot)} sequences`], [tot && tot <= 8 ? answer.map((q) => `[${q.map(num).join(", ")}]`).join(" ") : tot ? "Liệt kê theo thứ tự nào cũng được." : "Mảng chỉ toàn giảm.", tot && tot <= 8 ? answer.map((q) => `[${q.map(numE).join(", ")}]`).join(" ") : tot ? "Any order of listing is fine." : "The array only falls."], { k: 0 });
    push(1, ["Tạo hết rồi mới bỏ trùng?", "Build everything, then drop duplicates?"], [`${num(2 ** n)} cách chọn, trong đó ${num(raw)} dãy hợp lệ mà chỉ <b>${num(tot)}</b> dãy khác nhau. ${raw > tot ? "Tốn công làm bản trùng rồi vứt đi." : "Hễ có số lặp lại là phải làm nhiều bản trùng."} Sắp xếp cho dễ thì <b>mất thứ tự</b>.`, `${numE(2 ** n)} choices, ${numE(raw)} of them valid, yet only <b>${numE(tot)}</b> different. ${raw > tot ? "Copies are built just to be thrown away." : "Any repeated number would create copies."} And sorting first <b>loses the order</b>.`], { k: 0 });
    push(2, ["Thêm từng số, mỗi chỗ một giá trị một lần", "Add one at a time, each value once per spot"], ["Từ một dãy đang có, thử các số <b>phía sau</b> không nhỏ hơn số cuối. Cùng một chỗ mà gặp lại <b>giá trị đã thử</b> thì bỏ: lần gặp đầu đã để lại nhiều lựa chọn nhất.", "From the sequence so far, try <b>later</b> numbers not below its last. Meeting <b>a value already tried</b> at this spot, skip it: the first one left the most choices."], { k: 1, lines: [0, 2] });
    if (sm) N.forEach((t, i) => { if (!i) return; const v = t.path.at(-1), b = `[${t.path.map(num).join(", ")}]`, be = `[${t.path.map(numE).join(", ")}]`, pb = t.path.length > 1 ? `sau [${t.path.slice(0, -1).map(num).join(", ")}]` : "ở chỗ đầu tiên", pe = t.path.length > 1 ? `after [${t.path.slice(0, -1).map(numE).join(", ")}]` : "at the first spot"; push(2, t.dup ? [`Lại gặp ${num(v)}: bỏ`, `${numE(v)} again: skip`] : [`Dãy ${b}`, `Sequence ${be}`], t.dup ? [`Số ${num(v)} đã thử ${pb}. Đi tiếp chỉ ra <b>bản trùng</b>.`, `The value ${numE(v)} was tried ${pe}. Going on would only give <b>copies</b>.`] : t.path.length > 1 ? ["Có từ hai số: <b>ghi lại</b>, rồi thử thêm tiếp.", "Two or more numbers: <b>write it down</b>, then try to extend it."] : ["Mới có một số, chưa ghi. Thử thêm tiếp.", "Only one number, not written yet. Try to extend it."], { k: i + 1, u: i, lines: t.dup ? [4] : t.path.length > 1 ? [5, 1] : [5] }); }); else push(2, ["Cứ thế thử hết", "And so on for all"], [`${num(tot)} dãy, không dãy nào bị tạo hai lần.`, `${numE(tot)} sequences, none built twice.`], { k: 1, lines: [0, 1, 2, 3, 4, 5] });
    end([`Có <b>${num(tot)}</b> dãy.`, `There ${tot === 1 ? "is" : "are"} <b>${numE(tot)}</b> sequence${es(tot)}.`], ["Nhiều nhất 2ⁿ dãy, chép mỗi dãy O(n): <b>O(2ⁿ · n)</b>.", "At most 2ⁿ sequences, copying each takes O(n): <b>O(2ⁿ · n)</b>."], ["Không được sắp xếp thì chống trùng bằng <b>tập riêng cho từng chỗ</b>.", "When sorting is not allowed, avoid copies with <b>a set for each spot</b>."], { k: m, all: 1 });
    return { answer, steps, A, n, N: sm ? N.map((t) => ({ p: t.p, v: t.path.length ? t.path.at(-1) : "", ix: t.ix, dup: t.dup || 0, len: t.path.length })) : [], sm, tot: num(tot), answer };
  },

  draw(st, g, { A, N, sm, tot }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"), cur = st.u != null ? N[st.u].ix : []; cells("a", A.map(mi), (v, i) => (cur.includes(i) ? (N[st.u].dup && i === cur[cur.length - 1] ? "red!" : "g1!") : "g0"), { max: 42, h: 34, size: 16, idx: false }); y += 6; if (!sm) note("b", ["(quá nhiều nhánh để vẽ)", "(too many branches to draw)"]); else tree("t", N.map((t) => t.p), (i) => { if (i >= st.k) return "line"; const t = N[i], me = i === st.u; if (t.dup) return "red" + (me ? "#" : "~"); if (me) return "g1#"; return t.len > 1 ? "g2" : i ? "g0" : "soft"; }, { t: (i) => (i < st.k && i ? mi(N[i].v) : i ? "" : "●"), r: 15, dy: 46, size: 15 });
    note("lg", ["xanh lá: dãy đã ghi, đỏ: bỏ vì trùng", "green: written down, red: skipped copy"], { size: 13, c: "soft" });
    if (st.done) ans([tot + " dãy", tot.replace(/\./g, ",") + (tot === "1" ? " sequence" : " sequences")]);
    g.text("floor", 0, y, "");
  },
};
