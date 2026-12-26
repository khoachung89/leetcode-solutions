const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1408, String Matching in an Array. A word can only hide inside a longer one. For each word, look through the longer words and stop at the first that contains it. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 4 to 6 words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["as", "mass", "class", "hero", "superhero"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["leetcode", "et", "code"]] },
    ex1: { name: ["Không từ nào nằm trong từ khác", "None inside another"], input: [["blue", "green", "bu"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const P = ["leetcode", "code", "et", "blue", "green", "superhero", "hero", "as", "mass", "ma", "class", "sun", "sunset", "set", "reset", "her"], out = []; const n = r(4, 6); while (out.length < n) { const w = P[r(0, P.length - 1)]; if (!out.includes(w)) out.push(w); } return [out];
  },
  code: [
    "result = []",
    "for w in words:",
    "    for other in words:",
    "        if len(w) < len(other) and w in other:",
    "            result.append(w)",
    "            break",
    "return result",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, toy = n <= 6 && A.every((w) => w.length <= 10), S = A.map((w, i) => { let look = 0; for (let j = 0; j < n; j++) if (A[j].length > w.length) { look++; const p = A[j].indexOf(w); if (p >= 0) return { i, j, p, look }; } return { i, j: -1, look }; });
    const answer = S.filter((q) => q.j >= 0).map((q) => A[q.i]);
    // Independent check: collect every substring of every other word.
    { const want = A.filter((w, i) => A.some((o, j) => { if (i === j) return false; for (let a = 0; a + w.length <= o.length; a++) if ([...w].every((c, k) => o[a + k] === c)) return true; return false; })); if (want.join() !== answer.join()) throw new Error("differs from checking every start"); }
    const many = A.map((w, i) => A.filter((o, j) => j !== i && o.includes(w))), dup = A.findIndex((_, i) => many[i].length > 1), q0 = (w) => `“${w}”`, list = answer.slice(0, 8).map(q0).join(", ");
    push(0, ["Từ nào nằm gọn trong từ khác?", "Which words sit inside another?"], ["Phải là các chữ <b>liền nhau</b>, đúng thứ tự. Trả về theo thứ tự nào cũng được.", "The letters must be <b>next to each other</b>, in order. Any order of the result is fine."]);
    push(0, answer.length ? [`Có ${num(answer.length)} từ`, `There ${answer.length === 1 ? "is" : "are"} ${numE(answer.length)} word${es(answer.length)}`] : ["Không có từ nào", "There are none"], answer.length ? [`${list}.`, `${list}.`] : ["Danh sách rỗng.", "The result is empty."], { got: answer });
    push(1, ["Thấy nằm trong là ghi luôn?", "Write it down at every hit?"], dup >= 0 ? [`${q0(A[dup])} nằm trong ${many[dup].map(q0).join(" và ")} nên bị ghi <b>${num(many[dup].length)} lần</b>. Từ nào cũng nằm trong chính nó nữa.`, `${q0(A[dup])} is inside ${many[dup].map(q0).join(" and ")}, so it is written <b>${numE(many[dup].length)} times</b>. And every word is inside itself.`] : ["Một từ có thể nằm trong <b>nhiều từ</b>, và từ nào cũng nằm trong <b>chính nó</b>. Ghi bừa là thừa.", "A word can be inside <b>several others</b>, and every word is inside <b>itself</b>. Writing at each hit gives extras."], { dup, big: dup >= 0 ? A.map((o, j) => (j !== dup && o.includes(A[dup]) ? o.indexOf(A[dup]) : -1)) : [] });
    push(1, ["Chỉ tìm trong từ dài hơn, thấy là dừng", "Look only in longer words, stop at a hit"], ["Các từ khác nhau nên từ chứa nó phải <b>dài hơn hẳn</b>. Dừng ngay ở lần thấy đầu tiên thì không bao giờ trùng.", "The words differ, so the one holding it must be <b>longer</b>. Stopping at the first hit never repeats a word."]);
    const got = []; if (toy) S.forEach((q) => { const w = A[q.i]; if (q.j >= 0) got.push(w); push(2, q.j >= 0 ? [`${q0(w)} nằm trong ${q0(A[q.j])}`, `${q0(w)} is inside ${q0(A[q.j])}`] : [`${q0(w)}: không nằm trong từ nào`, `${q0(w)}: inside no other word`], q.j >= 0 ? ["Ghi lại rồi <b>dừng</b>, không tìm tiếp.", "Write it down and <b>stop</b> looking."] : q.look ? [`Đã tìm trong ${num(q.look)} từ dài hơn.`, `Looked in ${numE(q.look)} longer word${es(q.look)}.`] : ["Không có từ nào dài hơn nên khỏi tìm.", "No word is longer, so there is nothing to search."], { i: q.i, j: q.j, p: q.p, got: [...got], lines: q.j >= 0 ? [1, 2, 3, 4, 5] : [1, 2, 3] }); });
    else push(2, ["Xét từng từ", "Go through the words"], [`${num(n)} từ.`, `${numE(n)} words.`], { lines: [1, 2, 3, 4, 5] });
    end(answer.length ? [`<b>${list}</b>.`, `<b>${list}</b>.`] : ["Danh sách <b>rỗng</b>.", "An <b>empty</b> list."], ["n từ, mỗi từ dài L: <b>O(n² · L²)</b>. Chỉ tối đa 100 từ dài 30 nên rất nhanh.", "n words of length L: <b>O(n² · L²)</b>. With at most 100 words of 30 letters that is quick."], ["Đọc <b>giới hạn trước</b> khi tối ưu. Dữ liệu nhỏ thì cách thẳng thắn là đủ.", "Read the <b>limits first</b>. When the data is small, the direct way is enough."], { got: answer });
    return { answer, steps, A, n, toy };
  },

  draw(st, g, { A, n, toy }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(nhiều từ quá, không vẽ)", "(too many words to draw)"]); else {
      const L = Math.max(...A.map((w) => w.length)), c = Math.min(34, (W - 14) / L), x0 = W / 2 - L * c / 2, h = 36, live = st.i !== undefined;
      A.forEach((w, i) => [...w].forEach((ch, k) => { const hit = live ? i === st.j && k >= st.p && k < st.p + A[st.i].length : st.dup >= 0 && st.big[i] >= 0 && k >= st.big[i] && k < st.big[i] + A[st.dup].length, me = i === (live ? st.i : st.dup), short = live && !me && w.length <= A[st.i].length, res = !live && st.got && st.got.includes(w); g.box("w" + i + "_" + k, x0 + (k + .5) * c, y + 18 + i * h, c - 3, h - 6, { t: ch, size: Math.min(17, c * .6), bold: true, r: 5, ...look(hit ? (live ? "g2#" : "red#") : me ? "g1#" : short ? "line-" : res ? "g2" : "g0") }); }));
      y += n * h + 10;
      note("k", live ? ["cam: từ đang xét    mờ: không dài hơn", "orange: current word    faint: not longer"] : [" ", " "], { size: 13 });
      if (st.got && !st.done) { if (st.got.length) chips("g", st.got, () => "g2", { size: 14, h: 28 }); else y += 38; }
    }
    if (st.done && st.got.length && toy) chips("g", st.got, () => "g2#", { size: 14, h: 28 });
    if (st.done && !st.got.length) ans("[]");
    g.text("floor", 0, y, "");
  },
};
