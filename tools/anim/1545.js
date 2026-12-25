const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1545, Find Kth Bit in Nth Binary String. The string is its own shorter version, then a 1, then the same thing mirrored with every bit flipped. So a position in the right half points to one in the left half, and the problem shrinks. Viewers play, pause, step or scrub, switch language, change speed and try random n and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 13] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, 11] },
    ex1: { name: ["Đúng chính giữa", "Exactly in the middle"], input: [3, 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, r(0, 1) ? 4 : 12); return [n, r(1, 2 ** n - 1)];
  },
  code: [
    ["lật = không", "flip = no"],
    ["trong khi n > 1:", "while n > 1:"],
    ["    giữa = 2^(n − 1)", "    mid = 2^(n − 1)"],
    ["    k = giữa → trả về 1     (lật thì 0)", "    k = mid → return 1     (0 if flip)"],
    ["    k > giữa → k = 2^n − k,     đổi cờ lật", "    k > mid → k = 2^n − k,     toggle flip"],
    ["    n − 1", "    n − 1"],
    ["trả về 0     (lật thì 1)", "return 0     (1 if flip)"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = ["0"]; if (n <= 4) for (let i = 1; i < n; i++) S.push(S[i - 1] + "1" + [...S[i - 1]].map((c) => (c === "1" ? "0" : "1")).reverse().join("")); const sm = n <= 4, T = []; let m = n, q = k, fl = false, answer = null; while (m > 1) { const md = 2 ** (m - 1); if (q === md) { answer = fl ? "0" : "1"; T.push({ m, q, md, w: "mid", fl }); break; } if (q > md) { const nq = 2 ** m - q; T.push({ m, q, md, w: "right", nq, fl, f2: !fl }); q = nq; fl = !fl; } else T.push({ m, q, md, w: "left", nq: q, fl, f2: fl }); m--; } if (answer === null) { answer = fl ? "1" : "0"; T.push({ m: 1, q, w: "base", fl }); }
    const pos = T.map((t) => [t.m, t.q]);
    push(0, ["Chuỗi tự lặp lại chính nó", "A string built from itself"], ["Chuỗi đầu là 0. Chuỗi sau = <b>chuỗi trước</b>, rồi <b>1</b>, rồi <b>chuỗi trước lật bit và viết ngược</b>. " + `Ký tự thứ <b>${num(k)}</b> của chuỗi thứ <b>${num(n)}</b> là gì?`, "The first string is 0. Each next one = <b>the previous</b>, then <b>1</b>, then <b>the previous flipped and reversed</b>. " + `What is character <b>${numE(k)}</b> of string <b>${numE(n)}</b>?`], { a: 1 });
    push(0, [`Đó là ${answer}`, `It is ${answer}`], [`Chuỗi thứ ${num(n)} dài ${num(2 ** n - 1)} ký tự.`, `String ${numE(n)} has ${numE(2 ** n - 1)} character${es(2 ** n - 1)}.`], { a: 1, h: [[n, k]], ok: true });
    push(1, ["Dựng cả chuỗi ra?", "Build the whole string?"], ["Với n = 20, chuỗi dài hơn <b>1 triệu</b> ký tự, mà ta chỉ cần đúng một.", "For n = 20 it has over <b>1 million</b> characters, and we need just one."], { a: 1 });
    push(2, ["Hỏi k nằm ở nửa nào", "Ask which half k is in"], ["Nửa trái: giống hệt chuỗi ngắn hơn. Chính giữa: luôn là 1. Nửa phải: <b>soi gương</b> sang vị trí 2^n − k rồi <b>lật bit</b>. Mỗi lần n giảm 1.", "Left half: same as the shorter string. Middle: always 1. Right half: <b>mirror</b> to position 2^n − k and <b>flip the bit</b>. Each time n drops by 1."], { a: 1, h: [[n, k]], lines: [0] });
    T.forEach((t, i) => { const h = pos.slice(0, i + 1); if (t.w === "right" || t.w === "left") h.push([t.m - 1, t.nq]); push(2, t.w === "right" ? [`n = ${t.m}: ${num(t.q)} ở nửa phải`, `n = ${t.m}: ${numE(t.q)} is on the right`] : t.w === "left" ? [`n = ${t.m}: ${num(t.q)} ở nửa trái`, `n = ${t.m}: ${numE(t.q)} is on the left`] : t.w === "mid" ? [`n = ${t.m}: ngay chính giữa`, `n = ${t.m}: exactly the middle`] : ["n = 1: chuỗi chỉ có số 0", "n = 1: the string is just 0"], t.w === "right" ? [`Soi gương: ${num(2 ** t.m)} − ${num(t.q)} = <b>${num(t.nq)}</b>. Nhớ là phải lật: ${t.f2 ? "có" : "không, vì lật hai lần là hết"}.`, `Mirror: ${numE(2 ** t.m)} − ${numE(t.q)} = <b>${numE(t.nq)}</b>. Flip now: ${t.f2 ? "yes" : "no, two flips cancel"}.`] : t.w === "left" ? [`Giữ nguyên vị trí ${num(t.q)} trong chuỗi ngắn hơn.`, `Keep position ${numE(t.q)} in the shorter string.`] : [`Bit là ${t.w === "mid" ? 1 : 0}, ${t.fl ? "phải lật" : "không lật"}: <b>${answer}</b>.`, `The bit is ${t.w === "mid" ? 1 : 0}, ${t.fl ? "flipped" : "not flipped"}: <b>${answer}</b>.`], { a: Math.min(n, i + 2), h, fl: t.f2 ?? t.fl, lines: t.w === "right" ? [1, 2, 4, 5] : t.w === "left" ? [1, 2, 5] : t.w === "mid" ? [2, 3] : [6] }); });
    end([`Ký tự cần tìm là <b>${answer}</b>.`, `The character is <b>${answer}</b>.`], ["Mỗi bước giảm n đi 1: <b>O(n)</b>, không dựng chuỗi.", "Each step lowers n by 1: <b>O(n)</b>, with no string built."], ["Thứ gì <b>chứa bản nhỏ của chính nó</b>? Đừng dựng ra, hãy lần theo vị trí.", "Something <b>made of smaller copies of itself</b>? Do not build it, just follow the position."], { a: 1, h: [[n, k]], ok: true, lines: [T[T.length - 1].w === "mid" ? 3 : 6] });
    return { answer, steps, S, n, sm, answer };
  },

  draw(st, g, { S, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); if (st.fl != null) chips("fl", [st.fl ? ["đang lật", "flipped"] : ["không lật", "not flipped"]], () => (st.fl ? "g1" : "g0"), { size: 15, h: 28 }); } else { const tot = 2 ** n - 1, sw = 30, u = Math.min(30, (W - sw - 8) / tot), x0 = (W - sw - tot * u) / 2 + sw; for (let r0 = 0; r0 < st.a && r0 < n; r0++) { const m = n - r0, s = S[m - 1], y0 = y + 20 + r0 * 46, md = 2 ** (m - 1), X = (q) => x0 + (q - 0.5) * u; g.text("n" + m, 14, y0, `n = ${m}`.length > 5 ? `${m}` : String(m), { size: 14, bold: true }); const hit = (st.h || []).filter((q) => q[0] === m).map((q) => q[1]); [...s].forEach((c, i) => { const p = i + 1, h = hit.includes(p); g.box(`b${m}_${p}`, X(p), y0, u - 2, 28, { t: c, size: Math.min(16, Math.max(11, u * 0.72)), bold: h || p === md, r: 4, c: h ? (st.ok ? "g2" : "g1") : p === md ? "g3" : p > md ? "soft" : "g0", fill: h ? "solid" : "tint", on: h }); }); const up = (st.h || []).find((q) => q[0] === m + 1); if (up && hit.length && r0) g.line("l" + m, X(up[1]), y0 - 46 + 15, X(hit[0]), y0 - 16, { c: "g1", w: 2, arrow: true }); } y += 40 + (Math.min(st.a, n) - 1) * 46; if (st.fl != null) chips("fl", [st.fl ? ["đang lật", "flipped"] : ["không lật", "not flipped"]], () => (st.fl ? "g1" : "g0"), { size: 15, h: 28 }); }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
