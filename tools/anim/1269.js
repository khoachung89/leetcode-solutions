const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1269, Number of Ways to Stay in the Same Place After Some Steps. The page draws time downwards and position across, so each walk is a path and each cell counts the paths that reach it. Viewers play, pause, step or scrub, switch language, change speed and try random inputs. It reads like a dynamic programming table visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, 100] },
    short: { name: ["Mảng ngắn", "Short array"], input: [5, 2] },
    single: { name: ["Mảng một ô", "One cell"], input: [3, 1] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); return [2 + R(6), 1 + R(6)]; },
  code: [
    ["width = min(arrLen, steps // 2 + 1)", "width = min(arrLen, steps // 2 + 1)"],
    "dp = [1, 0, 0, ...]",
    "for _ in range(steps):",
    "    for i in range(width):",
    ["        new[i] = dp[i-1] + dp[i] + dp[i+1]   # bỏ ô ngoài mảng", "        new[i] = dp[i-1] + dp[i] + dp[i+1]   # skip cells outside"],
    "    dp = new % 1_000_000_007",
    "return dp[0]",
  ],

  record([n, len]) {
    const M = 1000000007, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), w = Math.min(len, Math.floor(n / 2) + 1), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, P3 = (e) => "3" + String(e).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]), F = (x) => x.toLocaleString("en-US").replace(/,/g, " ");
    const rows = [[1, ...Array(w - 1).fill(0)]]; for (let t = 1; t <= n; t++) { const p = rows[t - 1]; rows.push(p.map((v, i) => (v + (p[i - 1] || 0) + (p[i + 1] || 0)) % M)); }
    const answer = rows[n][0];
    if (n <= 9) { const f = (p, k) => (p < 0 || p >= len ? 0 : k === 0 ? +(p === 0) : f(p - 1, k - 1) + f(p, k - 1) + f(p + 1, k - 1)), z = f(0, n); if (z !== answer) throw new Error(`trying every walk gives ${z}, not ${answer}`); }
    // one walk that comes back, and one that goes too far
    const top = Math.min(w - 1, Math.floor((n - 1) / 2), 2), good = Array.from({ length: n + 1 }, (_, t) => Math.max(0, Math.min(t - (n - 2 * top >= 2 ? 1 : 0), top, n - t))), far = Array.from({ length: n + 1 }, (_, t) => (t <= w ? t : 2 * w - t)), wide = len > w;

    push(0, ["Đi rồi quay về ô 0", "Walk and come back to cell 0"], [`Mỗi bước: <b>sang trái, đứng yên hoặc sang phải</b>, không ra khỏi mảng ${len} ô. Có bao nhiêu cách để sau <b>${n} bước</b> lại ở ô 0?`, `Each step goes <b>left, stays or goes right</b>, inside an array of ${s(len, "cell", "cells")}. How many ways end at cell 0 after <b>${s(n, "step", "steps")}</b>?`], { path: good });
    push(1, ["Thử hết mọi cách đi?", "Try every walk?"], [n <= 20 ? `Mỗi bước 3 lựa chọn, tức ${P3(n)} = <b>${F(3 ** n)}</b> dãy. Với 500 bước thì <b>không thể</b>.` : `Mỗi bước 3 lựa chọn, tức <b>${P3(n)}</b> dãy. <b>Không thể</b> thử hết.`, n <= 20 ? `With 3 choices per step there are ${P3(n)} = <b>${F(3 ** n)}</b> sequences. For 500 steps that is <b>hopeless</b>.` : `With 3 choices per step there are <b>${P3(n)}</b> sequences. That is <b>hopeless</b>.`], { path: good });
    if (wide) push(1, [`Cần cả ${F(len)} cột?`, `Do we need all ${F(len)} columns?`], [`Tới ô ${w} mất ${w} bước, chỉ còn ${n - w}, <b>không kịp về</b>. Chỉ cần <b>${w} cột</b> đầu.`, `Reaching cell ${w} takes ${s(w, "step", "steps")} and leaves ${n - w}: <b>too late to return</b>. The first <b>${s(w, "column is", "columns are")}</b> enough.`], { path: far, bad: true, lines: [0] });
    push(2, ["Đếm theo từng bước", "Count step by step"], ["Mỗi ô của bảng là <b>số cách đứng ở đó</b> sau từng ấy bước. Lúc đầu có 1 cách: ở ô 0. Ô mờ là nơi không kịp về.", "Each table cell is the <b>number of ways to be there</b> after that many steps. At first there is 1 way: at cell 0. Faded cells are too far to return."], { t: 0, lines: [0, 1] });
    const show = n <= 10 ? n : 5;
    for (let t = 1; t <= show; t++) { const f = w > 1 && t < n ? (t % 3 === 1 ? 0 : t % 3 === 2 ? Math.min(1, w - 1) : Math.min(2, w - 1)) : 0, p = rows[t - 1], src = [f - 1, f, f + 1].filter((i) => i >= 0 && i < w), nm = src.map(String);
      push(2, [`Sau ${t} bước`, `After ${s(t, "step", "steps")}`], [src.length === 1 ? "Chỉ có một ô nên chỉ có thể <b>đứng yên</b>." : `Vào ô ${f} từ các ô <b>${nm.join(", ")}</b> ở hàng trên.${f === 0 ? " Bên trái ô 0 là ngoài mảng." : f === len - 1 ? ` Bên phải ô ${f} là ngoài mảng.` : ""}`, src.length === 1 ? "There is only one cell, so the only move is to <b>stay</b>." : `Cell ${f} is entered from cells <b>${nm.join(", ")}</b> in the row above.${f === 0 ? " Left of cell 0 is outside." : f === len - 1 ? ` Right of cell ${f} is outside.` : ""}`], { t, f, src, calc: src.length > 1 ? [{ t: `${src.map((i) => p[i]).join(" + ")} = ${rows[t][f]}`, c: "g1" }] : undefined, lines: [2, 3, 4] }); }
    if (show < n) push(2, ["Cứ thế tới hàng cuối", "Continue to the last row"], [`Tính tiếp tới bước ${n}, mỗi lần lấy dư cho 1 000 000 007.`, `Continue to step ${n}, taking the remainder by 1 000 000 007 each time.`], { t: n, lines: [2, 5] });
    push(3, [`Kết quả: ${F(answer)}`, `Result: ${F(answer)}`], [`Ô 0 của hàng cuối: <b>${s(F(answer), "cách", "cách")}</b> về lại chỗ cũ sau ${n} bước.`, `Cell 0 of the last row: <b>${s(F(answer) === "1" ? 1 : F(answer), "way", "ways")}</b> to be back after ${s(n, "step", "steps")}.`], { t: n, end: true, lines: [6] });
    push(3, ["Chi phí", "Cost"], [`${n} hàng × ${w} cột = <b>${F(n * w)} ô</b>, mỗi ô cộng tối đa 3 số. Chỉ cần nhớ <b>hàng ngay trên</b>.`, `${s(n, "row", "rows")} × ${s(w, "column", "columns")} = <b>${s(F(n * w) === "1" ? 1 : F(n * w), "cell", "cells")}</b>, each adding at most 3 numbers. Only <b>the row above</b> is kept.`], { t: n, end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm đường đi thì <b>gộp theo vị trí</b>, đừng liệt kê từng đường. Và hỏi xem <b>xa tới đâu thì còn quay về kịp</b>.", "To count walks, <b>group them by position</b> instead of listing them. And ask <b>how far still leaves time to return</b>."], { t: n, end: true });
    return { answer, steps, rows, n, len, w };
  },

  draw(st, g, { rows, n, len, w }) {
    const { W } = g, side = W > 640, cols = Math.min(len, w + 1, 6), lab = side ? 110 : 74, cw = Math.min(side ? 96 : 64, (W - lab - 6) / cols), x0 = (W - lab - cols * cw) / 2 + lab + cw / 2, first = n <= 8 ? 0 : st.t > 7 ? n - 7 : 0, R = Math.min(n, 7 + (n === 8)) + 1, rh = Math.min(38, 300 / (R + 0.6)), y0 = 42, X = (i) => x0 + i * cw, Y = (t) => y0 + (t - first) * rh;
    g.text("hh", x0 - cw / 2 - 8, 12, ["ô", "cell"], { size: 14, a: "end" });
    for (let i = 0; i < cols; i++) g.text("h" + i, X(i), 12, String(i), { size: 15, bold: true, c: i >= w ? "soft" : "ink", dim: i >= w && !st.bad });
    for (let q = 0; q < R; q++) { const t = first + q; g.text("r" + q, x0 - cw / 2 - 8, Y(t), [t ? `${t} bước` : "đầu", t ? `step ${t}` : "start"], { size: 14, a: "end", bold: t === st.t, c: t === st.t ? "ink" : "soft" });
      for (let i = 0; i < cols; i++) { const out = i >= w, v = !out && st.t !== undefined && t <= st.t ? rows[t][i] : null, on = t === st.t && i === st.f, src = t === st.t - 1 && st.src?.includes(i), fin = st.end && t === n && i === 0, late = i > n - t; g.box(`c${q}_${i}`, X(i), Y(t), cw - 5, rh - 5, { t: v === null ? "" : String(v), size: v > 99999 ? 13 : 16, bold: on || fin, c: fin ? "g2" : on ? "g1" : src ? "g0" : v !== null && !late ? "g0" : "soft", fill: out ? "pane" : fin || on || (v && !late) ? "tint" : "pane", on: on || fin || src, dim: out || (late && !on && !src), r: 4, layer: 0 }); } }
    if (st.path && n <= 8) { st.path.slice(1).forEach((p, t) => { const a = st.path[t]; if (p < cols && a < cols) g.line("p" + t, X(a), Y(t), X(p), Y(t + 1), { c: st.bad ? "red" : "g1", w: 4, layer: 1 }); }); st.path.forEach((p, t) => { if (p < cols) g.box("d" + t, X(p), Y(t), 13, 13, { c: st.bad ? "red" : "g1", fill: "solid", r: 8, layer: 2, t: "" }); }); }
    g.text("floor", 0, y0 + (R - 0.5) * rh + 4, "");
  },
};
