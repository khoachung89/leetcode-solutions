const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2937, Make Three Strings Equal. Deleting from the right always leaves a prefix, so the three strings can only meet on a common prefix, and the longest one costs the least. Viewers play, pause, step or scrub, switch language, change speed and try random triples of strings of 2 to 6 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcde", "abxd", "abcd"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abc", "abb", "ab"] },
    ex1: { name: ["Khác nhau ngay chữ đầu", "Different from the first letter"], input: ["dac", "bac", "cac"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const p = arr(r(1, 4), () => "abc"[r(0, 2)]).join(""); return arr(3, () => p.slice(0, r(0, 5) ? p.length : 1) + arr(r(0, 2), () => "abc"[r(0, 2)]).join(""));
  },
  code: [
    "k = 0",
    "while k < min(len(s1), len(s2), len(s3)) and s1[k] == s2[k] == s3[k]:",
    "    k += 1",
    "if k == 0:",
    "    return -1",
    "return len(s1) + len(s2) + len(s3) - 3 * k",
  ],

  record([a, b, c]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = [a, b, c], mn = Math.min(a.length, b.length, c.length), all = a.length + b.length + c.length; let k = 0; const S = []; while (k < mn && a[k] === b[k] && b[k] === c[k]) { S.push({ j: k, ok: 1 }); k++; } if (k < mn) S.push({ j: k, ok: 0 });
    const answer = k ? all - 3 * k : -1; let plain = -1; for (let q = 1; q <= mn; q++) if (a.slice(0, q) === b.slice(0, q) && b.slice(0, q) === c.slice(0, q)) plain = all - 3 * q; if (plain !== answer) throw new Error("prefix walk differs from trying every length");
    let same = 0; for (let j = 0; j < mn; j++) if (a[j] === b[j] && b[j] === c[j]) same++; const wrong = all - 3 * same, trap = same > k, late = trap ? [...a].findIndex((v, j) => j > k && v === b[j] && v === c[j]) : -1;
    push(0, ["Xóa chữ cuối cho tới khi ba chuỗi bằng nhau", "Delete last letters until all three match"], ["Mỗi lần xóa <b>chữ cuối</b> của một chuỗi. Không chuỗi nào được <b>rỗng</b>. Cần ít nhất mấy lần?", "Each move deletes the <b>last letter</b> of one string. No string may become <b>empty</b>. What is the least number of moves?"], {});
    push(0, k ? [answer ? `Ít nhất ${answer} lần, còn lại “${a.slice(0, k)}”` : "0 lần: đã bằng nhau sẵn", answer ? `At least ${answer} move${es(answer)}, leaving “${a.slice(0, k)}”` : "0 moves: already equal"] : ["Không thể: −1", "Impossible: −1"], k ? [answer ? "Các ô đỏ nét đứt là chữ bị xóa." : "Không phải xóa chữ nào.", answer ? "The dashed red cells are the deleted letters." : "No letter has to go."] : ["Chữ đầu của ba chuỗi đã không giống nhau, mà chữ đầu thì không bỏ được.", "The first letters are not all the same, and a first letter can never be removed."], { k, cut: 3 });
    push(1, trap ? [`Đếm cột giống nhau: ra ${wrong}, sai`, `Counting equal columns gives ${wrong}, wrong`] : ["Thử mọi độ dài đích?", "Try every target length?"], trap ? [`Có ${same} cột giống nhau, nhưng muốn giữ cột ${late} thì phải giữ cả cột ${k} đang <b>khác nhau</b> ở trước nó.`, `${same} column${es(same)} agree${same === 1 ? "s" : ""}, but keeping column ${late} means keeping column ${k} before it, where they <b>differ</b>.`] : ["Mỗi lần thử lại cắt và so ba chuỗi từ đầu, tốn <b>O(n²)</b>.", "Each try cuts and compares all three strings again, <b>O(n²)</b> in total."], trap ? { eq: 1 } : {});
    push(1, ["Xóa từ phải thì luôn còn phần đầu", "Deleting on the right leaves the front"], ["Vậy ba chuỗi chỉ gặp nhau ở một <b>phần đầu chung</b>. Muốn xóa ít thì giữ phần đầu chung <b>dài nhất</b>.", "So they can only meet on a <b>common front part</b>. To delete the least, keep the <b>longest</b> one."], {});
    S.forEach(({ j, ok }) => push(2, ok ? [`Cột ${j}: cả ba là “${a[j]}”`, `Column ${j}: all three are “${a[j]}”`] : [`Cột ${j}: ${a[j]}, ${b[j]}, ${c[j]} không giống nhau`, `Column ${j}: ${a[j]}, ${b[j]}, ${c[j]} do not agree`], ok ? [`Phần đầu chung dài thêm: k = <b>${j + 1}</b>.${j + 1 === mn ? " Chuỗi ngắn nhất đã hết chữ, dừng." : ""}`, `The common front grows: k = <b>${j + 1}</b>.${j + 1 === mn ? " The shortest string has ended, so stop." : ""}`] : [`Dừng tại đây, k = <b>${k}</b>. Các cột sau không cần xem nữa.`, `Stop here with k = <b>${k}</b>. Later columns do not matter.`], { k: ok ? j + 1 : k, j, ok, lines: ok ? (j ? [1, 2] : [0, 1, 2]) : j ? [1] : [0, 1] }));
    if (!k) push(2, ["k = 0: không có gì chung", "k = 0: nothing in common"], ["Muốn bằng nhau phải xóa hết, mà chuỗi <b>không được rỗng</b>. Trả về −1.", "Matching would mean deleting everything, but no string <b>may be empty</b>. Return −1."], { k, lines: [3, 4] });
    else { let t = 0; A.forEach((s, i) => { const d = s.length - k; t += d; push(2, [d ? `Chuỗi ${i + 1}: xóa ${d} chữ` : `Chuỗi ${i + 1}: không phải xóa`, d ? `String ${i + 1}: delete ${d} letter${es(d)}` : `String ${i + 1}: nothing to delete`], [`Dài ${s.length}, giữ ${k}. Tổng số lần xóa: <b>${t}</b>.`, `Length ${s.length}, keep ${k}. Deleted in total: <b>${t}</b>.`], { k, cut: i + 1, t, lines: [5] }); }); }
    end(k ? [`${a.length} + ${b.length} + ${c.length} − 3 × ${k} = <b>${answer}</b>.`, `${a.length} + ${b.length} + ${c.length} − 3 × ${k} = <b>${answer}</b>.`] : ["Không có phần đầu chung: <b>−1</b>.", "No common front part: <b>−1</b>."], ["Đi qua nhiều nhất hết chuỗi ngắn nhất: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "At most the length of the shortest string: <b>O(n)</b> time, O(1) memory."], ["Chỉ xóa ở <b>cuối</b>? Phần còn lại luôn là <b>tiền tố</b>, nên hãy tìm tiền tố chung dài nhất, như bài 14.", "Deleting only at the <b>end</b>? What is left is a <b>prefix</b>, so look for the longest common prefix, as in problem 14."], { k, cut: 3, lines: [k ? 5 : 4] });
    return { answer, steps, A, mn };
  },

  draw(st, g, { A, mn, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const k = st.k ?? -1, eq = (j) => j < mn && A[0][j] === A[1][j] && A[1][j] === A[2][j], w = Math.max(...A.map((s) => s.length));
    table("s", A.map((s) => [...s]), (v, i, j) => (st.eq ? (eq(j) ? (A.some((_, q) => q <= j && !eq(q)) ? "red#" : "g2#") : "g0") : j === st.j ? (st.ok ? "g2#!" : "red#") : k > 0 && j < k ? "g2#" : k > 0 && st.cut > i && j >= k ? "red~" : k === 0 && st.cut && j === 0 ? "red#" : "g0"), { max: 50, h: 44, size: 19, top: Array.from({ length: w }, (_, j) => j), side: ["s1", "s2", "s3"] });
    if (st.part === 2) note("k", st.t !== undefined ? [`giữ ${k} chữ, đã xóa ${st.t}`, `keep ${k}, deleted ${st.t}`] : [`phần đầu chung: k = ${k}`, `common front: k = ${k}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
