const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3316, Find Maximum Removals From Source String. Do not choose what to delete; choose what to keep. Once a copy of the pattern is fixed inside the source, every other deletable letter can go, so look for the copy that uses the fewest deletable ones. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcbab", "ab", [0, 1, 2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abbaa", "aba", [0, 1, 2]] },
    ex1: { name: ["Không xóa được gì", "Nothing can go"], input: ["dda", "dda", [0, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 7), s = arr(n, () => "abc"[r(0, 2)]).join(""), I = Array.from({ length: n }, (_, i) => i), m = r(1, 3), P = I.map((i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).slice(0, m).map((e) => e[1]).sort((a, b) => a - b); const t = I.filter(() => r(0, 2)); return [s, P.map((i) => s[i]).join(""), t.length ? t : [0]];
  },
  code: [
    ["bảng[j] = số chữ xóa được nhiều nhất khi đã khớp j chữ đầu của mẫu", "best[j] = most deletions with the first j letters of the pattern matched"],
    ["bảng[0] = 0,     các ô khác: không thể", "best[0] = 0,     the rest: impossible"],
    ["với mỗi chữ c của chuỗi nguồn:", "for each letter c of the source:"],
    ["    t = 1 nếu được phép xóa c,   ngược lại 0", "    t = 1 if c may be deleted,   else 0"],
    ["    không dùng c:   bảng mới[j] = bảng[j] + t", "    not using c:   new[j] = best[j] + t"],
    ["    c trùng chữ thứ j của mẫu:   có thể lấy bảng[j − 1] thay thế", "    c equals the j-th pattern letter:   best[j − 1] is also allowed"],
    ["trả về ô cuối của bảng", "return the last cell"],
  ],

  record([s, p, I]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, m = p.length, NG = -Infinity, rm = new Uint8Array(n); I.forEach((i) => { rm[i] = 1; }); const sm = n <= 8 && m <= 5, B = [[0, ...Array(m).fill(NG)]]; let d = B[0]; for (let i = 0; i < n; i++) { const e = d.map((v) => v + rm[i]); for (let j = 1; j <= m; j++) if (p[j - 1] === s[i] && d[j - 1] > e[j]) e[j] = d[j - 1]; d = e; if (sm) B.push(e); } const answer = d[m], K = [], W1 = []; if (sm) { let j = m; W1.push(j); for (let i = n; i > 0; i--) { if (B[i][j] !== B[i - 1][j] + rm[i - 1]) { K.unshift(i - 1); j--; } W1.unshift(j); } } const del = I.filter((i) => !K.includes(i)), sh = (w) => (w.length > 12 ? w.slice(0, 11) + "…" : w);
    push(0, ["Xóa càng nhiều chữ càng tốt", "Delete as many letters as possible"], [`Chỉ được xóa các chữ <b>màu cam</b>, và phải luôn đọc được “<b>${sh(p)}</b>” theo thứ tự trong phần còn lại.`, `Only the <b>orange</b> letters may go, and “<b>${sh(p)}</b>” must stay readable, in order, in what is left.`], {});
    push(0, [`Xóa được ${num(answer)} chữ`, `${numE(answer)} letter${es(answer)} can go`], ["Các chữ xanh lá được giữ lại làm mẫu.", "The green letters are kept as the pattern."], { K, del });
    push(1, ["Thử mọi tập chữ để xóa?", "Try every set of deletions?"], ["Có <b>2ⁿ</b> tập.", "There are <b>2ⁿ</b> sets."], {});
    push(1, ["Khớp mẫu sớm nhất có thể?", "Match the pattern as early as possible?"], ["Có thể <b>phí mất các chữ được xóa</b>, trong khi chữ không xóa được nằm ở sau.", "That may <b>use up deletable letters</b> when fixed ones come later."], {});
    push(2, ["Chọn cái để giữ", "Choose what to keep"], ["Giữ một bản của mẫu, <b>mọi chữ cam còn lại đều xóa được</b>. Bảng: đã khớp j chữ thì xóa được mấy.", "Keep one copy of the pattern and <b>every other orange letter can go</b>. The table: deletions with j letters matched."], { k: 0, lines: [0, 1] });
    if (sm) for (let i = 1; i <= n; i++) { const c = s[i - 1], t = rm[i - 1], us = []; for (let j = 1; j <= m; j++) if (p[j - 1] === c && B[i - 1][j - 1] > NG) us.push(j); push(2, [`Chữ “${c}”: ${t ? "được xóa" : "không được xóa"}`, `Letter “${c}”: ${t ? "deletable" : "fixed"}`], [`Không dùng: ${t ? "mọi ô cộng 1" : "giữ nguyên hàng trên"}. ${us.length ? `Dùng làm chữ “${c}” của mẫu: có thể lấy <b>ô chéo trên</b>.` : "Mẫu không cần chữ này lúc này."}`, `Unused: ${t ? "every cell gains 1" : "copy the row above"}. ${us.length ? `Used as the pattern's “${c}”: <b>the cell diagonally above</b> also counts.` : "The pattern has no use for it now."}`], { k: i, us: us.filter((j) => B[i][j] !== B[i - 1][j] + t), lines: us.length ? [2, 3, 4, 5] : [2, 3, 4] }); } else push(2, ["Đi qua từng chữ", "Go letter by letter"], ["Mỗi chữ cập nhật cả hàng.", "Each letter updates the whole row."], { lines: [2, 3, 4, 5] });
    end([`Xóa được nhiều nhất <b>${num(answer)}</b> chữ.`, `At most <b>${numE(answer)}</b> letter${es(answer)} can go.`], ["Mỗi chữ nguồn so với mỗi chữ mẫu: <b>O(n × m)</b>.", "Each source letter against each pattern letter: <b>O(n × m)</b>."], ["Xóa nhiều nhất? <b>Đảo lại</b>: chọn phần phải giữ sao cho ít tốn nhất.", "Delete the most? <b>Flip it</b>: choose the cheapest part to keep."], { K, del, k: n, P: true, lines: [6] });
    return { answer, steps, s, p, rm: [...rm], W1, n, m, sm, B: B.map((w) => w.map((v) => (v === NG ? "✗" : v))) };
  },

  draw(st, g, { s, p, rm, W1, n, m, sm, B, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const X = cells("s", [...s], (_, i) => (st.K ? (st.K.includes(i) ? "g2!" : st.del.includes(i) ? "red~" : "") : (rm[i] ? "g1" : "") + (st.k === i + 1 ? "!" : "")), { idx: false, max: 40, h: 34 }); if (st.K) st.del.forEach((i) => g.line("x" + i, X.X(i) - 11, X.y + 11, X.X(i) + 11, X.y - 11, { c: "red", w: 2.5, layer: 2 })); note("sn", st.K ? ["xanh lá: giữ làm mẫu; gạch đỏ: xóa", "green: kept as the pattern; struck: deleted"] : ["cam: được phép xóa", "orange: may be deleted"], { size: 13 });
    if (st.k != null) { y += 2; table("t", B.map((w, i) => (i <= st.k ? w : w.map(() => ""))), (v, i, j) => (i > st.k ? "-" : st.P ? (W1[i] === j ? "g2!" : v === "✗" ? "-" : "") : i === st.k && st.us && st.us.includes(j) ? "g2!" : i === st.k - 1 && st.us && st.us.includes(j + 1) ? "g3!" : v === "✗" ? "-" : i === st.k ? "g0!" : "g0"), { top: ["∅", ...p], side: ["", ...s], sw: 26, max: 54, h: 25, size: 14 }); note("tn", ["cột: phần mẫu đã khớp; số: đã xóa", "column: pattern matched; number: deleted"], { size: 13 }); } }
    if (st.done) ans([`${answer} chữ`, `${answer} letter${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
