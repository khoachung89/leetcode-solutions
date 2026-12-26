const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3090, Maximum Length Substring With Two Occurrences. Slide a window over the string. When the new letter shows up a third time, cut from the left until only two of it are left. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 5 to 9 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bcbbbcba"] },
    ex1: { name: ["Toàn một chữ", "One letter only"], input: ["aaaa"] },
    ex2: { name: ["Không chữ nào quá hai lần", "No letter more than twice"], input: ["aabbcc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => "abc"[r(0, 2)]).join("")];
  },
  code: [
    "count = Counter()",
    "left = best = 0",
    "for right, ch in enumerate(s):",
    "    count[ch] += 1",
    "    while count[ch] > 2:",
    "        count[s[left]] -= 1",
    "        left += 1",
    "    best = max(best, right - left + 1)",
    "return best",
  ],

  record([s]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, A = [...s], K = [...new Set(A)].sort(), S = [], at = (L, R) => K.map((c) => A.slice(L, R + 1).filter((v) => v === c).length);
    let L = 0, best = 0, bw = [0, 0];
    for (let R = 0; R < n; R++) {
      const ch = A[R], from = L, over = at(L, R)[K.indexOf(ch)] > 2;
      if (over) { S.push({ t: 0, L, R, ch, best }); while (at(L, R)[K.indexOf(ch)] > 2) L++; }
      const up = R - L + 1 > best; if (up) { best = R - L + 1; bw = [L, R]; }
      S.push({ t: over ? 2 : 1, L, R, ch, best, up, gone: A.slice(from, L).join("") });
    }
    const answer = best;
    let plain = 0; for (let a = 0; a < n; a++) for (let b = a; b < n; b++) if (Math.max(...at(a, b)) <= 2) plain = Math.max(plain, b - a + 1);
    if (plain !== answer) throw new Error("recorded run differs from trying every substring");
    const starts = [0]; let nb = 0; for (let i = 0; i < n; i++) { const a = starts.at(-1); if (A.slice(a, i).filter((v) => v === A[i]).length === 2) starts.push(i); nb = Math.max(nb, i - starts.at(-1) + 1); }
    const word = s.slice(bw[0], bw[1] + 1), subs = n * (n + 1) / 2;
    push(0, ["Đoạn dài nhất, mỗi chữ tối đa hai lần", "Longest stretch, each letter at most twice"], ["Chọn một đoạn <b>liền nhau</b> của chuỗi sao cho không chữ nào có mặt quá <b>hai lần</b>.", "Pick a <b>contiguous</b> piece of the string where no letter appears more than <b>twice</b>."], {});
    push(0, [`Đáp án của ví dụ này: ${answer}`, `This example's answer: ${answer}`], [`Đoạn “${word}” dài <b>${answer}</b> và không chữ nào quá hai lần.`, `The piece “${word}” has length <b>${answer}</b> and no letter more than twice.`], { bw });
    push(1, nb < answer ? ["Gặp chữ thứ ba thì bỏ hết, đếm lại?", "On a third copy, drop everything and restart?"] : ["Thử mọi đoạn?", "Try every piece?"], nb < answer ? [`Cắt như vậy, mảnh dài nhất chỉ là <b>${nb}</b>, nhưng đáp án là <b>${answer}</b>. Ta đã vứt cả những chữ vẫn còn dùng được.`, `Cut this way, the longest part is only <b>${nb}</b>, but the answer is <b>${answer}</b>. Letters that were still usable got thrown away.`] : [`Chuỗi này có <b>${subs}</b> đoạn, đoạn nào cũng phải đếm lại. Hai đoạn cạnh nhau gần như giống hệt, đếm lại là phí công.`, `This string has <b>${subs}</b> pieces, and each would be counted afresh. Neighbouring pieces are nearly the same, so that is wasted work.`], nb < answer ? { starts } : {});
    push(1, ["Chỉ cắt bên trái vừa đủ", "Cut on the left, just enough"], ["Chỉ <b>chữ vừa thêm</b> mới có thể vượt quá hai. Bỏ dần từ bên trái tới khi chữ đó còn hai, phần còn lại giữ nguyên.", "Only the <b>letter just added</b> can go over two. Drop letters from the left until two of it remain, and keep the rest."], {});
    push(2, ["Cửa sổ rỗng, mọi số đếm bằng 0", "Empty window, every count is 0"], ["Đầu phải đi từng chữ một. Đầu trái chỉ đi tới, không bao giờ lùi.", "The right end moves one letter at a time. The left end only moves forward."], { L: 0, R: -1, g: 1, b: 0, lines: [0, 1] });
    S.forEach((q) => { const o = { L: q.L, R: q.R, g: 1, b: q.best, bad: q.t === 0, hot: q.ch }, len = q.R - q.L + 1;
      if (q.t === 0) push(2, [`Thêm ${q.ch}: thành ba chữ ${q.ch}`, `Add ${q.ch}: now there are three`], [`Quá hai rồi. Phải bỏ bớt bên trái cho tới khi mất đi một chữ <b>${q.ch}</b>.`, `One too many. Drop letters on the left until one <b>${q.ch}</b> is gone.`], { ...o, lines: [2, 3, 4] });
      else push(2, q.t === 2 ? [`Bỏ “${q.gone}” bên trái: còn dài ${len}`, `Drop “${q.gone}” on the left: length ${len}`] : [`Thêm ${q.ch}: dài ${len}`, `Add ${q.ch}: length ${len}`], [(q.t === 2 ? `Chữ ${q.ch} chỉ còn hai. ` : `Không chữ nào quá hai. `) + (q.up ? `Dài nhất tới giờ: <b>${q.best}</b>.` : `Chưa hơn <b>${q.best}</b>.`), (q.t === 2 ? `Two copies of ${q.ch} are left. ` : `No letter is over two. `) + (q.up ? `Longest so far: <b>${q.best}</b>.` : `Not longer than <b>${q.best}</b>.`)], { ...o, lines: q.t === 2 ? [4, 5, 6, 7] : [2, 3, 7] }); });
    end([`Đoạn dài nhất: “${word}”, dài <b>${answer}</b>.`, `The longest piece: “${word}”, length <b>${answer}</b>.`], ["Mỗi chữ vào cửa sổ một lần và ra nhiều nhất một lần: <b>O(n)</b>.", "Each letter enters the window once and leaves at most once: <b>O(n)</b>."], ["Nếu cắt ngắn một đoạn hợp lệ mà vẫn hợp lệ thì nghĩ tới <b>cửa sổ trượt</b>. Bài 3 là bản “tối đa một lần”.", "If a valid piece stays valid when shortened, think of a <b>sliding window</b>. Problem 3 is the “at most once” version."], { bw, lines: [8] });
    return { answer, steps, A, K, n };
  },

  draw(st, g, { A, K, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const bw = st.bw || (st.g && st.R >= 0 ? [st.L, st.R] : null), inside = (i) => bw && i >= bw[0] && i <= bw[1];
    const R = cells("a", A, (v, i) => (st.starts ? (st.starts.filter((q) => q <= i).length % 2 ? "g0" : "g3") : st.bw ? (inside(i) ? "g2#" : "line") : st.g ? (inside(i) ? (st.bad && v === st.hot ? "red#" : i === st.R ? "g1#" : "g0") : i < st.L ? "line-" : "line") : "g0"), { idx: false, max: 48, h: 40 });
    if (bw) g.box("wn", (R.X(bw[0]) + R.X(bw[1])) / 2, R.y, (bw[1] - bw[0] + 1) * R.c + 2, 50, { t: "", r: 9, c: st.bw ? "g2" : st.bad ? "red" : "g0", fill: "none", on: true, layer: 0 });
    y += 12;
    if (st.starts) note("cap", ["mỗi lần đổi màu là một lần đếm lại", "each colour change is a restart"], { size: 14 });
    if (bw) {
      const cnt = K.map((c) => A.slice(bw[0], bw[1] + 1).filter((v) => v === c).length);
      note("cl", ["số lần trong cửa sổ", "copies inside the window"], { size: 14 });
      y += 4;
      table("c", [cnt], (v, i, j) => (v > 2 ? "red#" : v === 2 ? (st.bw ? "g2" : "g0") : "line"), { top: K, max: 54, h: 36 });
    }
    if (st.g) note("b", [`dài nhất tới giờ: ${st.b}`, `longest so far: ${st.b}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
