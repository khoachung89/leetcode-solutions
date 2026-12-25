const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 522, Longest Uncommon Subsequence II. If a piece of a string hides in no other string, then neither does the whole string, and the whole is longer. So only whole strings compete, and one that threads through another is out. Viewers play, pause, step or scrub, switch language, change speed and try random three to six short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["aabbcc", "abc", "bcab", "aabbcc", "cb"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["aba", "cdc", "eae"]] },
    ex1: { name: ["Chuỗi nào cũng bị chứa", "Every string is contained"], input: [["aaa", "aaa", "aa"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = "abc"; return [arr(r(3, 6), () => arr(r(1, 6), () => L[r(0, 2)]).join(""))];
  },
  code: [
    ["dài = −1", "best = −1"],
    ["với mỗi chuỗi s trong danh sách:", "for each string s in the list:"],
    ["    không dài hơn dài:     bỏ qua", "    not longer than best:     skip"],
    ["    s luồn được vào một chuỗi khác:     loại", "    s threads through another string:     out"],
    ["    không thì:     dài = độ dài của s", "    otherwise:     best = length of s"],
    ["trả về dài", "return best"],
  ],

  record([D]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const match = (w, t) => { const o = []; for (let k = 0; k < t.length && o.length < w.length; k++) if (t[k] === w[o.length]) o.push(k); return o.length === w.length ? o : null; }; let best = -1, bi = -1; const st0 = D.map(() => 0), z = [...st0], S = []; D.forEach((w, i) => { if (w.length <= best) { z[i] = 1; S.push({ i, skip: 1, z: [...z], best }); return; } let j = -1, M = null; for (let t = 0; t < D.length && j < 0; t++) if (t !== i && (M = match(w, D[t]))) j = t; if (j < 0) { if (bi >= 0) z[bi] = 1; best = w.length; bi = i; z[i] = 2; S.push({ i, z: [...z], best, w: 1 }); } else { z[i] = 3; S.push({ i, j, M, z: [...z], best }); } }); const answer = best, lg = Math.max(...D.map((w) => w.length)), nb = (v) => String(v).replace("-", "−"), fz = st0.map((_, i) => (i === bi ? 2 : 0));
    push(0, ["Dãy con chỉ có ở đúng một chuỗi", "A subsequence found in just one string"], ["Dãy con: xóa bớt vài chữ (hoặc không xóa), <b>giữ thứ tự</b>. Tìm dãy con <b>dài nhất</b> chỉ lấy được từ đúng một chuỗi trong danh sách, trả về độ dài.", "A subsequence: delete some letters (or none), <b>keeping the order</b>. Find the <b>longest</b> one that comes from exactly one string of the list; return its length."], { z: st0 });
    push(0, best > 0 ? [`Dài nhất là ${best}`, `The longest has length ${best}`] : ["Không có: −1", "None: −1"], best > 0 ? [`Cả chuỗi “${D[bi]}”.`, `The whole string “${D[bi]}”.`] : ["Chuỗi nào cũng nằm lọt trong một chuỗi khác.", "Every string fits inside another one."], { z: fz });
    push(1, ["Liệt kê mọi dãy con?", "List every subsequence?"], [`Chuỗi 10 chữ có tới <b>1.024</b> dãy con. ${lg !== best ? `Còn lấy luôn chuỗi dài nhất thì ra ${lg}, <b>sai</b>: chuỗi đó còn xuất hiện ở chỗ khác.` : "Còn lấy luôn chuỗi dài nhất thì chỉ đúng khi nó không bị trùng."}`, `A string of 10 letters has up to <b>1,024</b>. ${lg !== best ? `And just taking the longest string gives ${lg}, <b>wrong</b>: that one appears elsewhere too.` : "And just taking the longest string is right only if it has no twin."}`], { z: st0 });
    push(2, ["Chỉ cần xét cả chuỗi", "Only whole strings matter"], ["Nếu một mẩu của s không có ở chuỗi nào khác, thì <b>cả s cũng không</b>: có s là có mọi mẩu của nó. Mà cả s thì dài hơn, nên lấy cả chuỗi luôn.", "If a piece of s is in no other string, <b>neither is s itself</b>: having s means having all its pieces. And s is longer, so take the whole string."], { z: st0, lines: [0] });
    S.forEach((t) => { const w = D[t.i]; push(2, t.skip ? [`“${w}”: không dài hơn ${t.best}`, `“${w}”: not longer than ${t.best}`] : t.w ? [`“${w}”: không lọt vào đâu cả`, `“${w}”: fits nowhere else`] : w === D[t.j] ? [`“${w}”: có một bản y hệt`, `“${w}”: it has a twin`] : [`“${w}”: nằm lọt trong “${D[t.j]}”`, `“${w}”: fits inside “${D[t.j]}”`], t.skip ? ["Có lấy cũng không hơn. Bỏ qua.", "It could not improve anything. Skip."] : t.w ? [`Đã dò mọi chuỗi khác. Dài nhất tới giờ: <b>${t.best}</b>.`, `Checked against all others. Longest so far: <b>${t.best}</b>.`] : [w === D[t.j] ? "Mọi dãy con của nó đều có ở <b>cả hai</b> chuỗi. Loại." : "Vậy nó là dãy con của <b>hai chuỗi</b>. Loại.", w === D[t.j] ? "All its subsequences are in <b>both</b>. Out." : "So it is a subsequence of <b>two strings</b>. Out."], { z: t.z, i: t.i, j: t.j, M: t.M, w: t.w, skip: t.skip, lines: t.skip ? [2] : t.w ? [3, 4] : [3] }); });
    end(best > 0 ? [`Dài nhất: <b>${best}</b>.`, `The longest: <b>${best}</b>.`] : ["Không có: <b>−1</b>.", "None: <b>−1</b>."], ["So mọi cặp chuỗi, mỗi lần đi dọc một chuỗi: <b>O(n² · L)</b>.", "Compare every pair, walking one string each time: <b>O(n² · L)</b>."], ["Trước khi liệt kê, hỏi: <b>đáp án có thể phóng to thành thứ gì đơn giản hơn không?</b>", "Before listing, ask: <b>can the answer be enlarged into something simpler?</b>"], { z: fz, i: bi < 0 ? undefined : bi, w: 1 });
    return { answer, steps, D, answer };
  },

  draw(st, g, { D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const row = (key, w, yy, f) => { const c = Math.min(34, (W - 8) / Math.max(1, w.length)), x = (W - w.length * c) / 2; [...w].forEach((ch, i) => { const [cl, dim] = f(i); g.box(key + i, x + (i + 0.5) * c, yy, c - 3, 32, { t: ch, size: Math.min(17, c * 0.6), bold: true, r: 5, c: cl, fill: "tint", dim }); }); return (i) => x + (i + 0.5) * c; }, y1 = y + 18, y2 = y1 + 74; if (st.i != null) { const X1 = row("s", D[st.i], y1, () => [st.w ? "g2" : st.skip ? "soft" : "g1", !!st.skip]); if (st.j != null) { const X2 = row("t", D[st.j], y2, (k) => [st.M.includes(k) ? "g1" : "soft", false]); st.M.forEach((k, i) => g.line("l" + i, X1(i), y1 + 17, X2(k), y2 - 17, { c: "g1", w: 2 })); } else if (st.w) g.text("ok", W / 2, y1 + 42, g.t(["✓ chỉ có ở chuỗi này", "✓ only in this string"]), { size: 15, bold: true, c: "g2" }); } y = y2 + 34;
    chips("d", D, (v, i) => { const z = st.z[i], me = i === st.i, ot = i === st.j; if (z === 2) return "g2#"; if (ot) return "g3!"; if (z === 3) return "red" + (me ? "!" : "-"); if (z === 1) return me ? "soft!" : "-"; return "g0"; }, { size: 14.5, h: 30 });
    if (st.done) ans([String(answer).replace("-", "−"), String(answer).replace("-", "−")]);
    g.text("floor", 0, y, "");
  },
};
