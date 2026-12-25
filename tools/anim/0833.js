const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 833, Find And Replace in String. Every check looks at the original string, so do all checks first and mark where a match starts. Then one walk from left to right writes the new string and nothing ever shifts. Viewers play, pause, step or scrub, switch language, change speed and try random a short string with up to three replacements.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bananatree", [0, 6, 3], ["ban", "tree", "na"], ["p", "split", "xx"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcd", [0, 2], ["ab", "ec"], ["eee", "ffff"]] },
    ex1: { name: ["Cả ba chỗ đều khớp", "All three match"], input: ["vmokgggqzp", [3, 5, 1], ["kg", "ggq", "mo"], ["s", "so", "bfr"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 11), s = arr(n, () => "abc"[r(0, 2)]).join(""), I = [], S = [], T = []; for (let i = r(0, 2); i < n && I.length < 3;) { const l = Math.min(n - i, r(1, 3)); I.push(i); S.push(r(0, 3) ? s.slice(i, i + l) : arr(l, () => "abc"[r(0, 2)]).join("")); T.push(arr(r(1, 4), () => "xyz"[r(0, 2)]).join("")); i += l + r(0, 2); } if (!I.length) { I.push(0); S.push(s[0]); T.push("x"); } if (r(0, 1)) { I.reverse(); S.reverse(); T.reverse(); } return [s, I, S, T];
  },
  code: [
    ["khớp[i] = chưa có gì", "match[i] = nothing yet"],
    ["với mỗi thao tác k:     tại vị trí i của nó,     chuỗi gốc có đúng nguồn[k]?     thì khớp[i] = k", "for each operation k:     does the original string     have source[k] at its position i?     then match[i] = k"],
    ["i đi từ đầu tới cuối chuỗi gốc:", "i walks through the original string:"],
    ["    khớp[i] có thao tác k:     viết đích[k], nhảy qua nguồn[k]", "    match[i] is operation k:     write target[k], jump over source[k]"],
    ["    không có:     chép chữ s[i], bước 1", "    nothing there:     copy s[i], step 1"],
  ],

  record([s, I, S, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, K = I.length, M = Array(n).fill(-1), ok = I.map((i, k) => { const q = s.startsWith(S[k], i); if (q) M[i] = k; return q; }), out = [], W1 = [], sm = n <= 14 && K <= 4; let i = 0; while (i < n) { const k = M[i], a = i, w = k >= 0 ? T[k] : s[i]; i += k >= 0 ? S[k].length : 1; out.push([w, k]); const L = W1.at(-1); if (k < 0 && L && L.k < 0) { L.b = i - 1; L.w += w; } else W1.push({ k, a, b: i - 1, w }); W1.at(-1).o = out.map((x) => [...x]); } const answer = out.map((x) => x[0]).join(""); let nv = s; I.forEach((i, k) => { if (nv.startsWith(S[k], i)) nv = nv.slice(0, i) + T[k] + nv.slice(i + S[k].length); }); const sh = (w) => (w.length > 18 ? w.slice(0, 17) + "…" : w), nk = ok.filter(Boolean).length, flat = (o) => o.flatMap(([w, k]) => [...w].map((c) => [c, k]));
    push(0, ["Thay nhiều chỗ cùng một lúc", "Replace in several places at once"], [`Mỗi thao tác: nếu tại vị trí i của chuỗi gốc có <b>đúng chuỗi nguồn</b> thì thay bằng chuỗi đích. Các thao tác diễn ra <b>đồng thời</b>, và có thể cho theo thứ tự bất kỳ.`, "Each operation: if the original string has <b>exactly the source</b> at position i, put the target there. All happen <b>at the same time</b> and may come in any order."], { z: 0 });
    push(0, [`Kết quả: ${sh(answer)}`, `Result: ${sh(answer)}`], [`${num(nk)} trên ${num(K)} thao tác khớp.`, `${numE(nk)} of ${numE(K)} operation${es(K)} match${nk === 1 ? "es" : ""}.`], { z: K, o: sm ? flat(out) : [] });
    push(1, ["Thay lần lượt từng cái?", "Replace one after another?"], nv !== answer ? [`Ra <b>${sh(nv)}</b>, sai. Thay xong một chỗ thì chuỗi <b>dài ra hoặc ngắn lại</b>, vị trí của các chỗ sau bị lệch.`, `That gives <b>${sh(nv)}</b>, wrong. One replacement makes the string <b>longer or shorter</b>, and the later positions no longer fit.`] : ["Ở đây may mà đúng. Thường thì thay xong một chỗ, chuỗi <b>dài ra hoặc ngắn lại</b>, vị trí của các chỗ sau bị lệch.", "Lucky here. Usually one replacement makes the string <b>longer or shorter</b>, and the later positions no longer fit."], { z: 0 });
    push(2, ["Kiểm tra trước, viết sau", "Check first, write later"], ["Mọi phép kiểm tra đều nhìn vào <b>chuỗi gốc</b>. Vậy lượt đầu chỉ kiểm tra và <b>đánh dấu</b> chỗ khớp, chưa sửa gì. Lượt sau mới viết chuỗi mới.", "Every check looks at the <b>original</b>. So the first pass only checks and <b>marks</b> the matches, changing nothing. The second pass writes the new string."], { z: 0, lines: [0] });
    if (sm) { I.forEach((i, k) => push(2, ok[k] ? [`Vị trí ${i} có đúng "${S[k]}"`, `Position ${i} has "${S[k]}"`] : [`Vị trí ${i} không có "${S[k]}"`, `Position ${i} does not have "${S[k]}"`], ok[k] ? [`Đánh dấu: ở đây sẽ viết <b>${T[k]}</b>.`, `Mark it: <b>${T[k]}</b> will go here.`] : ["Bỏ thao tác này, các chữ giữ nguyên.", "Drop this operation, the letters stay."], { z: k + 1, op: k, sp: [i, Math.min(n - 1, i + S[k].length - 1)], lines: [1] })); W1.forEach((t) => push(2, t.k >= 0 ? [`Viết ${t.w} thay cho ${s.slice(t.a, t.b + 1)}`, `Write ${t.w} for ${s.slice(t.a, t.b + 1)}`] : [`Chép ${t.w}`, `Copy ${t.w}`], t.k >= 0 ? [`Có dấu ở vị trí ${t.a}, nhảy tới vị trí ${t.b + 1}.`, `Position ${t.a} is marked, jump to ${t.b + 1}.`] : ["Không có dấu, giữ nguyên.", "No mark here, keep as is."], { z: K, sp: [t.a, t.b], wr: 1, o: flat(t.o), lines: t.k >= 0 ? [2, 3] : [2, 4] })); } else push(2, ["Đánh dấu rồi viết", "Mark, then write"], [`${num(nk)} chỗ khớp.`, `${numE(nk)} match${nk === 1 ? "" : "es"}.`], { z: 0, lines: [1, 2, 3, 4] });
    end([`<b>${sh(answer)}</b>.`, `<b>${sh(answer)}</b>.`], ["Hai lượt đi thẳng: <b>O(tổng độ dài các chuỗi)</b>.", "Two straight passes: <b>O(total length of the strings)</b>."], ["Nhiều thay đổi đồng thời: <b>tách pha đọc khỏi pha ghi</b>, và ghi ra chỗ mới.", "For changes at the same time, <b>separate reading from writing</b>, and write to a new place."], { z: K, o: sm ? flat(out) : [] });
    return { answer, steps, s: sm ? s : "", I, S: sm ? S : [], T: sm ? T : [], ok, n, K, sm, sh: sh(answer), len: answer.length, answer };
  },

  draw(st, g, { s, I, S, T, ok, n, K, sm, sh, len }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const LK = ["g1", "g3", "g4", "g0"], u = Math.min(32, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y1 = y + 20, own = Array(n).fill(-1); I.forEach((i, k) => { if (ok[k] && k < st.z) for (let j = 0; j < S[k].length; j++) own[i + j] = k; }); [...s].forEach((c, i) => { const h = st.sp && i >= st.sp[0] && i <= st.sp[1], bad = h && st.op != null && !ok[st.op]; g.box("s" + i, X(i), y1, u - 3, 32, { t: c, size: 16, bold: true, r: 5, c: bad ? "red" : own[i] >= 0 ? LK[own[i] % 4] : "soft", fill: own[i] >= 0 || bad ? "tint" : "pane", on: !!h }); g.text("n" + i, X(i), y1 + 25, String(i), { size: 11.5, c: "soft" }); }); const yy = y1 + 54; I.forEach((i, k) => { const cy = yy + k * 28, dn = k < st.z, c = dn ? (ok[k] ? LK[k % 4] : "red") : "soft"; g.box("o" + k, W / 2, cy, Math.min(W - 20, 290), 24, { r: 6, c, fill: dn ? "tint" : "pane", on: st.op === k }); g.text("ot" + k, W / 2 - 4, cy, g.t([`vị trí ${i}: ${S[k]} → ${T[k]}`, `position ${i}: ${S[k]} → ${T[k]}`]) + (dn ? (ok[k] ? "  ✓" : "  ✗") : ""), { size: 13.5, bold: true }); }); const y2 = yy + K * 28 + 22, o = st.o || [], v = Math.min(28, (W - 12) / Math.max(1, len)), Z = (i) => W / 2 + (i - (len - 1) / 2) * v; g.text("rl", W / 2, y2 - 16, ["chuỗi mới", "the new string"], { size: 12.5, c: "soft" }); for (let i = 0; i < len; i++) { const q = o[i]; g.box("r" + i, Z(i), y2 + 10, v - 2.5, 30, { t: q ? q[0] : "", size: Math.max(11, Math.min(16, v * 0.7)), bold: true, r: 5, c: !q ? "line" : q[1] >= 0 ? LK[q[1] % 4] : "g2", fill: q ? "tint" : "pane" }); } y = y2 + 34; }
    if (st.done) ans(sh);
    g.text("floor", 0, y, "");
  },
};
