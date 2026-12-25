const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 524, Longest Word in Dictionary through Deleting. First ask the cheap question, could this word beat the best one at all. Only then thread its letters through the long string, always taking the earliest match. Viewers play, pause, step or scrub, switch language, change speed and try random a short string and three to six words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["streamline", ["team", "line", "smile", "train", "sea", "steal"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abpcplea", ["ale", "apple", "monkey", "plea"]] },
    ex1: { name: ["Không từ nào được", "No word fits"], input: ["abc", ["d", "xyz"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = "abcd", s = arr(r(4, 10), () => L[r(0, 3)]).join(""); return [s, arr(r(3, 6), () => (r(0, 3) ? [...s].filter(() => r(0, 1)).join("") || "a" : arr(r(1, 4), () => L[r(0, 3)]).join("")))];
  },
  code: [
    ["tốt = \"\"", "best = \"\""],
    ["với mỗi từ trong danh sách:", "for each word in the list:"],
    ["    không dài hơn tốt, cũng không cùng dài mà đứng trước:     bỏ qua", "    not longer, nor equally long and earlier:     skip"],
    ["    đi dọc s, gặp đúng chữ đang cần thì sang chữ sau", "    walk along s; at the letter needed, move to the next"],
    ["    khớp hết các chữ:     tốt = từ", "    all letters matched:     best = word"],
  ],

  record([s, D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const match = (w) => { const o = []; let i = 0; for (let k = 0; k < s.length && i < w.length; k++) if (s[k] === w[i]) { o.push(k); i++; } return o; }; let best = "", bi = -1; const S = [], stt = D.map(() => 0); D.forEach((w, q) => { const old = best, longer = w.length > best.length, tie = w.length === best.length && w < best; if (!longer && !tie) { stt[q] = 1; S.push({ q, skip: 1, old, bi, z: [...stt], same: w.length === old.length }); return; } const M = match(w), ok = M.length === w.length; if (ok) { if (bi >= 0) stt[bi] = 1; best = w; bi = q; stt[q] = 2; } else stt[q] = 3; S.push({ q, M, ok, old, bi, z: [...stt], tie }); }); const answer = best, fits = D.filter((w) => match(w).length === w.length).length, z0 = D.map(() => 0);
    push(0, ["Xóa bớt chữ để ra từ dài nhất", "Delete letters to leave the longest word"], [`Xóa vài chữ của <b>${s}</b>, giữ nguyên thứ tự. Tìm từ <b>dài nhất</b> trong danh sách tạo ra được; bằng nhau thì lấy từ đứng trước trong từ điển.`, `Delete some letters of <b>${s}</b>, keeping the order. Find the <b>longest</b> word of the list you can leave; on a tie, the one first in the alphabet.`], { z: z0 });
    push(0, best ? [`Từ “${best}”`, `The word “${best}”`] : ["Không từ nào: trả về chuỗi rỗng", "No word: return the empty string"], best ? ["Các chữ không nối là các chữ bị xóa.", "The letters without a line are deleted."] : ["Từ nào cũng thiếu ít nhất một chữ.", "Every word lacks at least one letter."], { z: z0.map((_, q) => (q === bi ? 2 : 0)), q: bi, M: bi >= 0 ? match(best) : null, ok: 1 });
    push(1, ["Thử mọi cách xóa?", "Try every way to delete?"], [`${s.length} chữ có <b>${num(2 ** s.length)}</b> cách giữ hoặc xóa, 1.000 chữ thì không đếm nổi. Đi ngược lại: lấy <b>từng từ</b> rồi hỏi nó có luồn được vào chuỗi không.`, `${s.length} letter${es(s.length)} give <b>${numE(2 ** s.length)}</b> ways to keep or delete; 1,000 letters are beyond counting. Go the other way: take <b>each word</b> and ask if it threads through.`], { z: z0 });
    push(2, ["Hỏi câu rẻ trước", "Ask the cheap question first"], ["Từ này <b>có thể thắng</b> từ tốt nhất không? Chỉ khi dài hơn, hoặc cùng dài mà đứng trước. Không thể thì khỏi dò.", "<b>Could</b> this word beat the best one? Only if longer, or equally long and earlier. If not, do not even check."], { z: z0, lines: [0, 1] });
    S.forEach((t) => { const w = D[t.q]; if (t.skip) push(2, [`“${w}”: không thể thắng`, `“${w}”: cannot win`], w === t.old ? ["Trùng với từ đang giữ. Bỏ qua.", "Same as the word we hold. Skip."] : t.same ? [`Cùng dài với “${t.old}” nhưng đứng sau trong từ điển. Bỏ qua, <b>không cần dò</b>.`, `As long as “${t.old}” but later in the alphabet. Skip, <b>no check needed</b>.`] : [`Ngắn hơn “${t.old}”. Bỏ qua, <b>không cần dò</b>.`, `Shorter than “${t.old}”. Skip, <b>no check needed</b>.`], { z: t.z, q: t.q, skip: 1, lines: [2] }); else push(2, t.ok ? [`“${w}”: luồn được`, `“${w}”: it threads through`] : [`“${w}”: kẹt ở chữ ${w[t.M.length]}`, `“${w}”: stuck at ${w[t.M.length]}`], t.ok ? [`Mỗi chữ lấy <b>chỗ sớm nhất</b> gặp được, để chừa nhiều chỗ nhất cho chữ sau. ${t.old ? (t.tie ? `Cùng dài với “${t.old}” mà đứng trước` : `Dài hơn “${t.old}”`) + ", thay nó." : "Giữ từ này."}`, `Each letter takes the <b>earliest place</b>, leaving the most room for the rest. ${t.old ? (t.tie ? `As long as “${t.old}” but earlier` : `Longer than “${t.old}”`) + ", so it takes over." : "Keep this word."}`] : [t.M.length ? `Sau chữ ${w[t.M.length - 1]} đã nối, chuỗi không còn chữ ${w[t.M.length]} nào nữa.` : `Chuỗi không có chữ ${w[0]} nào.`, t.M.length ? `After the matched ${w[t.M.length - 1]} there is no ${w[t.M.length]} left in the string.` : `The string has no ${w[0]} at all.`], { z: t.z, q: t.q, M: t.M, ok: t.ok, lines: t.ok ? [3, 4] : [3] }); });
    end(best ? [`Từ dài nhất: <b>${best}</b>.`, `The longest word: <b>${best}</b>.`] : ["Không có từ nào: chuỗi rỗng.", "There is none: the empty string."], ["Mỗi từ đi dọc chuỗi một lần: <b>O(số từ · độ dài)</b>.", "Each word walks the string once: <b>O(words · length)</b>."], ["Kiểm tra dãy con: <b>lấy chữ khớp sớm nhất</b>. So sánh rẻ làm trước, dò đắt làm sau.", "Subsequence check: <b>take the earliest match</b>. Cheap comparison first, costly check after."], { z: stt.map((v) => (v === 2 ? 2 : 0)), q: bi, M: bi >= 0 ? match(best) : null, ok: 1 });
    return { answer, steps, s, D, answer };
  },

  draw(st, g, { s, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = s.length, cw = Math.min(34, (W - 8) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, w = st.q >= 0 && st.q != null ? D[st.q] : "", M = st.M || [], y1 = y + 18, y2 = y1 + 74, kc = st.ok ? "g2" : "g1"; [...s].forEach((c, i) => { const on = M.includes(i); g.box("s" + i, X(i), y1, cw - 3, 32, { t: c, size: Math.min(17, cw * 0.6), bold: true, r: 5, c: on ? kc : "soft", fill: on ? "tint" : "none", dim: !on && !!st.M && !!st.ok }); }); const ww = Math.min(34, (W - 8) / Math.max(1, w.length)), xw = (W - w.length * ww) / 2, XW = (i) => xw + (i + 0.5) * ww; M.forEach((k, i) => g.line("l" + i, X(k), y1 + 17, XW(i), y2 - 17, { c: kc, w: 2 })); [...w].forEach((c, i) => { const on = i < M.length, bad = !!st.M && !st.ok && i === M.length; g.box("w" + i, XW(i), y2, ww - 3, 32, { t: c, size: Math.min(17, ww * 0.6), bold: true, r: 5, c: bad ? "red" : on ? kc : "soft", fill: on || bad ? "tint" : "none", on: bad, dim: !!st.skip }); }); y = y2 + 34;
    chips("d", D, (v, i) => { const z = st.z[i]; if (z === 2) return "g2#"; if (z === 3) return "red" + (i === st.q ? "!" : "-"); if (z === 1) return i === st.q ? "soft!" : "-"; return i === st.q ? "g1!" : "g0"; }, { size: 14.5, h: 30 });
    note("lg", ["xanh đậm: từ đang giữ", "solid green: the word we hold"], { size: 13, c: "soft" });
    if (st.done) ans(answer ? [answer, answer] : ["“”", "“”"]);
    g.text("floor", 0, y, "");
  },
};
