const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3315, Construct the Minimum Bitwise Array II. Joining x with x + 1 simply switches on the lowest zero of x. Run it backwards: some bit in the block of ones at the end of the target was the one switched on, and the highest such bit gives the smallest x. Viewers play, pause, step or scrub, switch language, change speed and try random prime numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[11, 23, 13, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 5, 7]] },
    ex1: { name: ["Toàn bit 1", "All bits are ones"], input: [[31, 127]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 4), () => [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 71, 79, 103, 127][r(0, 21)])];
  },
  code: [
    ["với mỗi số nguyên tố p:", "for each prime p:"],
    ["    p chẵn:   ghi −1          (kết quả phép HOẶC này luôn lẻ)", "    p is even:   write −1          (this OR is always odd)"],
    ["    t = độ dài dãy bit 1 ở cuối của p", "    t = length of the block of ones at the end of p"],
    ["    ghi p − 2^(t − 1)          (tắt bit cao nhất của dãy đó)", "    write p − 2^(t − 1)          (switch off that block's highest bit)"],
    ["trả về các số đã ghi", "return the written numbers"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = [], T = []; const sm = A.length <= 7 && A.every((p) => p < 1024), w = Math.max(3, ...A.map((p) => p.toString(2).length)) + (A.some((p) => (p & (p + 1)) === 0) ? 1 : 0), bt = (v) => v.toString(2).padStart(w, "0"); A.forEach((p, i) => { if (p % 2 === 0) { answer.push(-1); if (sm) T.push({ i, p, ev: true }); return; } let t = 0; while (Math.floor(p / 2 ** t) % 2) t++; const x = p - 2 ** (t - 1); answer.push(x); if (sm) T.push({ i, p, t, x }); }); const e = T.find((o) => o.t), sh = (v) => (v.length > 8 ? num(v.length) + "…" : v.map((z) => num(z)).join(", "));
    push(0, ["Tìm x nhỏ nhất: x HOẶC (x + 1) = p", "Find the smallest x: x OR (x + 1) = p"], ["Phép <b>HOẶC</b> theo bit: bit nào có ở một trong hai số thì kết quả có bit đó.", "Bitwise <b>OR</b>: a bit is on in the result if it is on in either number."], {});
    push(0, ["Đáp án cho từng số", "The answer for each number"], [`[${sh(answer)}]. Không có x nào thì ghi −1.`, `[${sh(answer)}]. When no x exists, write −1.`], { k: A.length });
    push(1, ["Thử x = 0, 1, 2, …?", "Try x = 0, 1, 2, …?"], ["p tới <b>một tỉ</b>, thử từng số thì quá chậm.", "p goes up to <b>a billion</b>; far too slow."], {});
    if (e) push(2, [`Xem ${num(e.x)} HOẶC ${num(e.x + 1)}`, `Look at ${numE(e.x)} OR ${numE(e.x + 1)}`], ["Cộng 1 chỉ đổi phần cuối. Ghép lại, kết quả là x với <b>bit 0 thấp nhất được bật lên</b>.", "Adding 1 changes only the end. Joined, the result is x with its <b>lowest 0 switched on</b>."], { rows: ["x", "x + 1", "x | x+1"], bits: [bt(e.x), bt(e.x + 1), bt(e.p)], hb: w - e.t, k: 0, lines: [0] });
    T.forEach((o) => { if (o.ev) { push(2, [`${num(o.p)} là số chẵn: −1`, `${numE(o.p)} is even: −1`], ["Trong x và x + 1 luôn có một số lẻ, nên kết quả <b>luôn lẻ</b>.", "One of x and x + 1 is always odd, so the result is <b>always odd</b>."], { i: o.i, k: o.i + 1, rows: ["p"], bits: [bt(o.p)], ev: true, lines: [0, 1] }); return; } push(2, [`${num(o.p)}: dãy bit 1 ở cuối dài ${num(o.t)}`, `${numE(o.p)}: ${numE(o.t)} one${es(o.t)} at the end`], ["Bit vừa được bật phải nằm trong dãy này. Tắt <b>bit cao nhất</b> thì x nhỏ nhất.", "The bit switched on must lie in this block. Turning off <b>its highest bit</b> gives the smallest x."], { i: o.i, k: o.i, rows: ["p"], bits: [bt(o.p)], run: o.t, lines: [2] }); push(2, [`x = ${num(o.p)} − ${num(2 ** (o.t - 1))} = ${num(o.x)}`, `x = ${numE(o.p)} − ${numE(2 ** (o.t - 1))} = ${numE(o.x)}`], [`Kiểm tra: ${num(o.x)} HOẶC ${num(o.x + 1)} = <b>${num(o.p)}</b>.`, `Check: ${numE(o.x)} OR ${numE(o.x + 1)} = <b>${numE(o.p)}</b>.`], { i: o.i, k: o.i + 1, rows: ["x", "x + 1", "x | x+1"], bits: [bt(o.x), bt(o.x + 1), bt(o.p)], hb: w - o.t, lines: [3] }); }); if (!sm) push(2, ["Tắt bit cao nhất của dãy 1 ở cuối", "Turn off the top of the ending ones"], ["Làm vậy cho từng số.", "Do so for every number."], { lines: [0, 1, 2, 3] });
    end([`Đáp án: <b>[${sh(answer)}]</b>.`, `The answer: <b>[${sh(answer)}]</b>.`], ["Mỗi số nhiều nhất 30 bit: <b>O(n log p)</b>.", "At most 30 bits per number: <b>O(n log p)</b>."], ["Phép bit lạ? Viết ra nhị phân, xem <b>bit nào thay đổi</b> rồi đảo ngược lại.", "A strange bit rule? Write it in binary, see <b>which bit changes</b>, then undo it."], { k: A.length, lines: [4] });
    return { answer, steps, A, sm };
  },

  draw(st, g, { A, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ từng bit)", "(numbers too large to draw bit by bit)"]); else { const M = (v) => String(v).replace("-", "−"); const rows = [A, A.map((_, i) => (st.k != null && i < st.k ? M(answer[i]) : ""))]; table("a", rows, (v, i, j) => (i === 0 ? (j === st.i ? "g1!" : "") : v === "" ? "-" : j === st.i ? "g2!" : "g2"), { side: ["p", "x"], sw: 26, max: 54, h: 32, size: 16 });
    if (st.bits) { y += 6; const n = st.bits[0].length; table("t", st.bits.map((b) => [...b]), (v, i, j) => { const last = st.rows.length > 1 && i === 2; if (st.run) return j === n - st.run ? "red!" : j > n - st.run ? "g1!" : v === "1" ? "" : "-"; if (st.ev) return j === n - 1 ? "red!" : v === "1" ? "" : "-"; if (st.hb != null && j === st.hb) return i === 0 ? "red!" : last ? "g2!" : "g0!"; return v === "1" ? (last ? "g2" : "g0") : "-"; }, { side: st.rows, sw: 56, max: 36, h: 32, size: 16 }); if (st.run) note("n", ["đỏ: bit sẽ tắt; cam: phần còn lại của dãy", "red: bit to turn off; orange: rest of the block"], { size: 13 }); } }
    if (st.done) ans(answer.length > 7 ? ["xong", "done"] : `[${answer.join(", ").replace(/-/g, "−")}]`);
    g.text("floor", 0, y, "");
  },
};
