const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3877, Minimum Removals to Achieve Target XOR. Removing the fewest means keeping the most, and XOR values stay under 2¹⁴, so run a knapsack whose state is the XOR reached. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 6, 1], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], 2] },
    ex1: { name: ["Không thể", "Impossible"], input: [[2, 4], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 5), () => r(0, 7)), r(0, 7)];
  },
  code: [
    ["giữ[0] = 0,  các giữ[x] khác = chưa tới được", "keep[0] = 0,  all other keep[x] = unreachable"],
    ["với mỗi v trong nums:", "for each v in nums:"],
    ["    mới = bản sao của giữ                          (xóa v)", "    new = copy of keep                          (remove v)"],
    ["    với mỗi x đã tới được:", "    for each reachable x:"],
    ["        mới[x XOR v] = max(mới[x XOR v], giữ[x] + 1)     (giữ v)", "        new[x XOR v] = max(new[x XOR v], keep[x] + 1)     (keep v)"],
    ["    giữ = mới", "    keep = new"],
    ["return n − giữ[target],  hoặc −1 nếu chưa tới được", "return n − keep[target],  or −1 if unreachable"],
  ],

  record([A, t]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let Z = 8; while (Z <= Math.max(t, ...A)) Z *= 2; let K = Array(Z).fill(-1); K[0] = 0; const rows = [K], from = []; for (const v of A) { const q = [...K], f = Array(Z).fill(false); for (let x = 0; x < Z; x++) if (K[x] >= 0 && K[x] + 1 > q[x ^ v]) { q[x ^ v] = K[x] + 1; f[x ^ v] = true; } K = q; rows.push(K); from.push(f); }
    const best = K[t], answer = best < 0 ? -1 : n - best, kept = []; if (best >= 0) { let x = t; for (let i = n - 1; i >= 0; i--) if (from[i][x]) { kept.unshift(i); x ^= A[i]; } }
    const all = A.reduce((a, b) => a ^ b, 0), ks = kept.map((i) => A[i]).join(" XOR "), small = Z === 8 && n < 7;
    push(0, ["Xóa ít nhất có thể", "Remove as few as possible"], [`XOR của các số còn lại phải bằng <b>${t}</b>. Hiện tại XOR cả mảng là ${all}.`, `The XOR of what remains must be <b>${t}</b>. Right now the whole array gives ${all}.`], {});
    push(0, answer < 0 ? ["Không có cách nào", "There is no way"] : [`Xóa ${answer} số là đủ`, `Removing ${answer} is enough`], answer < 0 ? ["Không bộ nào cho XOR đúng: trả về <b>−1</b>.", "No choice gives the right XOR: return <b>−1</b>."] : kept.length ? [`Giữ ${ks}${kept.length > 1 ? ` = <b>${t}</b>` : ""}.`, `Keep ${ks}${kept.length > 1 ? ` = <b>${t}</b>` : ""}.`] : ["Xóa hết: mảng rỗng có XOR bằng <b>0</b>.", "Remove everything: an empty array has XOR <b>0</b>."], { kept: true });
    push(1, ["Thử mọi tập con?", "Try every subset?"], ["40 số có <b>hơn 1.000 tỉ</b> tập con.", "40 numbers have <b>over 1,000 billion</b> subsets."], {});
    push(1, ["Nhưng XOR thì có bao nhiêu giá trị?", "But how many XOR values are there?"], ["XOR không bật bit nào mà các số không có. Mọi số dưới 2¹⁴ nên chỉ có <b>16.384</b> giá trị.", "XOR never lights a bit that no number has. All are below 2¹⁴, so just <b>16,384</b> values."], {});
    push(2, ["Xóa ít nhất là giữ nhiều nhất", "Fewest removed = most kept"], ["Với mỗi giá trị XOR x, ghi lại <b>giữ được nhiều nhất mấy số</b>. Ban đầu chưa giữ gì: x = 0.", "For each XOR value x, record <b>the most numbers we can keep</b>. At first nothing is kept: x = 0."], { k: 0, lines: [0] });
    if (small) A.forEach((v, i) => { const P = rows[i], Q = rows[i + 1], ch = Q.map((q, x) => (q !== P[x] ? x : -1)).filter((x) => x >= 0), x = ch.includes(t) ? t : ch.at(-1); push(2, [`Thêm số ${v}`, `Add the number ${v}`], ch.length ? [`Xóa thì hàng giữ nguyên. Giữ thì từ XOR ${x ^ v} sang <b>${x}</b>, được ${Q[x]} số. Có ${ch.length} ô tốt lên.`, `Remove it: the row is copied. Keep it: XOR ${x ^ v} moves to <b>${x}</b>, ${Q[x]} kept. ${ch.length} cell${es(ch.length)} improve${ch.length === 1 ? "s" : ""}.`] : ["Không ô nào tốt lên.", "No cell improves."], { k: i + 1, v: i, fr: x ^ v, to: x, lines: [1, 2, 3, 4] }); });
    push(2, [`Đọc cột ${t}`, `Read column ${t}`], best < 0 ? ["Cột này <b>chưa bao giờ tới được</b>.", "This column was <b>never reached</b>."] : [`Giữ được nhiều nhất <b>${best}</b> trên ${n} số.`, `At most <b>${best}</b> of ${n} numbers can stay.`], { k: n, tg: true, kept: true, lines: [6] });
    end(answer < 0 ? ["Trả về <b>−1</b>.", "Return <b>−1</b>."] : [`${n} − ${best} = <b>${answer}</b> số phải xóa.`, `${n} − ${best} = <b>${answer}</b> to remove.`], ["40 × 16.384: khoảng <b>650.000</b> bước.", "40 × 16,384: about <b>650,000</b> steps."], ["Tập con quá nhiều nhưng kết quả thì ít? Làm quy hoạch động <b>theo kết quả</b>.", "Too many subsets but few results? Do the dynamic programming <b>over the results</b>."], { k: n, tg: true, kept: true, lines: [6] });
    return { answer, steps, A, t, n, kept, rows: small ? rows : [] };
  },

  draw(st, g, { A, t, n, kept, rows, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("t", [`target = ${t}`], () => "g3"); note("an", ["mảng nums", "the array nums"], { size: 13 }); cells("a", A, (v, i) => (i === st.v ? "g1!" : st.kept && answer >= 0 ? (kept.includes(i) ? "g2!" : "red") : st.k != null && i < st.k ? "g1" : ""), { max: 48, h: 36, idx: false });
    if (st.kept && answer >= 0) note("kn", ["xanh lá: giữ lại; đỏ: xóa", "green: kept; red: removed"], { size: 13 });
    if (st.k != null && rows.length) { note("rn", ["giữ nhiều nhất mấy số để có XOR x", "the most kept for each XOR x"], { size: 13 }); table("r", rows.map((q, i) => q.map((v) => (i > st.k ? "" : v < 0 ? "·" : v))), (v, i, j) => (v === "" ? "" : i === st.k && j === st.to ? "g2!" : st.v != null && i === st.k - 1 && j === st.fr ? "g1!" : st.tg && i === n && j === t ? (v === "·" ? "red!" : "g2!") : v === "·" ? "" : "g0"), { top: rows[0].map((_, x) => x), side: [["đầu", "start"], ...A.map((v) => `+${v}`)], sw: 38, max: 40, h: 26 }); }
    if (st.done) { const a = String(answer).replace("-", "−"); ans([`đáp án ${a}`, `answer ${a}`]); }
    g.text("floor", 0, y, "");
  },
};
