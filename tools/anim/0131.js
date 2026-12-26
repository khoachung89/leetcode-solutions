const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 131, Palindrome Partitioning. Walk through the string choosing the next piece, and only go on when that piece is a palindrome. A bad piece cuts off its whole branch at once. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 3 or 4 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabb"] },
    ex1: { name: ["Đối xứng cả chuỗi", "The whole word is one"], input: ["abba"] },
    ex2: { name: ["Chỉ có chữ lẻ", "Single letters only"], input: ["abc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 4), () => "ab"[r(0, 1)]).join("")];
  },
  code: [
    "def cut(start):",
    "    if start == n:",
    "        result.append(parts[:])",
    "        return",
    "    for end in range(start, n):",
    "        if pal[start][end]:",
    "            parts.append(s[start:end + 1])",
    "            cut(end + 1)",
    "            parts.pop()",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, pal = Array.from({ length: n }, () => Array(n).fill(false)), answer = [], par = [-1], lab = [""], rem = [s], good = [true], ev = [];
    for (let i = n - 1; i >= 0; i--) for (let j = i; j < n; j++) pal[i][j] = s[i] === s[j] && (j - i < 2 || pal[i + 1][j - 1]);
    const toy = n <= 5;
    const cut = (start, parts, me) => {
      if (start === n) { answer.push([...parts]); return; }
      let bad = null;
      for (let e = start; e < n; e++) {
        const piece = s.slice(start, e + 1), ok = pal[start][e]; let id = -1;
        if (toy) { id = par.length; par.push(me); lab.push(piece); good.push(ok); rem.push(s.slice(e + 1)); }
        if (!ok) { if (toy) { if (bad) { bad.ids.push(id); bad.w.push(piece); } else ev.push((bad = { ids: [id], w: [piece], parts: [...parts], at: start, found: answer.length })); } continue; }
        bad = null;
        if (toy) ev.push({ id, piece, parts: [...parts, piece], at: e + 1, full: e + 1 === n, found: answer.length + (e + 1 === n ? 1 : 0) });
        cut(e + 1, [...parts, piece], id);
      }
    };
    cut(0, [], 0);
    // Independent check: try all 2^(n-1) sets of cuts and keep those made of palindromes only.
    if (n <= 12) { const all = new Set(); for (let mask = 0; mask < 1 << (n - 1); mask++) { const p = [""]; for (let i = 0; i < n; i++) { p[p.length - 1] += s[i]; if (mask >> i & 1 && i < n - 1) p.push(""); } if (p.every((z) => z === [...z].reverse().join(""))) all.add(p.join("|")); } if (all.size !== answer.length || answer.some((p) => !all.has(p.join("|")))) throw new Error("differs from trying every set of cuts"); }
    const total = 2 ** (n - 1), res = answer.slice(0, 40).map((p) => p.join(" | ")), k = answer.length;
    push(0, ["Cắt sao cho đoạn nào cũng đối xứng", "Cut so that every piece is a palindrome"], [`Cắt “${s}” thành các đoạn liền nhau, đoạn nào đọc xuôi ngược cũng như nhau. Liệt kê <b>mọi cách</b>.`, `Cut “${s}” into pieces in a row, each reading the same both ways. List <b>every way</b>.`], { at: 0, parts: [], found: 0 });
    push(0, [`Có ${num(k)} cách`, `There ${k === 1 ? "is" : "are"} ${numE(k)} way${es(k)}`], ["Một chữ đứng riêng luôn đối xứng, nên cắt rời từng chữ lúc nào cũng được.", "A single letter is always a palindrome, so cutting into single letters always works."], { at: 0, parts: [], found: k });
    push(1, [`Thử cả ${num(total)} cách cắt rồi lọc?`, `Try all ${numE(total)} ways to cut, then filter?`], [`Ở đây ${num(total - k)} trong ${num(total)} cách là <b>phí công</b>. Với 16 chữ có tới <b>32.768</b> cách, mà đoạn đầu hỏng thì mọi cách sau nó đều hỏng.`, `Here ${numE(total - k)} of the ${numE(total)} ${total - k === 1 ? "is" : "are"} <b>wasted work</b>. With 16 letters there are <b>32,768</b> ways, and one bad first piece spoils every way behind it.`], { at: 0, parts: [], found: 0 });
    push(1, ["Chọn từng đoạn, hỏng là bỏ ngay", "Choose piece by piece, drop bad ones at once"], ["Mỗi nhánh là một cách chọn <b>đoạn kế tiếp</b>. Chỉ đi tiếp khi đoạn đó đối xứng.", "Each branch is one choice of the <b>next piece</b>. Go on only if that piece is a palindrome."], { at: 0, parts: [], found: 0, tree: true, seen: [0] });
    const seen = [0];
    ev.forEach((q) => { if (q.ids) { seen.push(...q.ids); const w = q.w.map((z) => `“${z}”`); push(2, [`${w.join(", ")}: không đối xứng`, `${w.join(", ")}: not ${w.length === 1 ? "a palindrome" : "palindromes"}`], ["Bỏ cả nhánh, <b>không cần xem</b> phần sau.", "Drop the whole branch <b>without looking</b> at the rest."], { ...q, tree: true, seen: [...seen], now: q.ids, bad: true, lines: [4, 5] }); } else { seen.push(q.id); push(2, q.full ? [`Lấy “${q.piece}”: hết chuỗi`, `Take “${q.piece}”: the string is used up`] : [`Lấy “${q.piece}”, còn “${s.slice(q.at)}”`, `Take “${q.piece}”, “${s.slice(q.at)}” is left`], q.full ? [`Ghi lại cách thứ ${num(q.found)}: <b>${q.parts.join(" | ")}</b>.`, `Write down way ${numE(q.found)}: <b>${q.parts.join(" | ")}</b>.`] : ["Đoạn này đối xứng, đi tiếp với phần còn lại.", "This piece is a palindrome, go on with the rest."], { ...q, tree: true, seen: [...seen], now: [q.id], lines: q.full ? [5, 6, 7, 1, 2] : [4, 5, 6, 7] }); } });
    if (!toy) push(2, ["Quay lui qua mọi đoạn", "Backtrack over every piece"], [`${num(n)} chữ.`, `${numE(n)} letters.`], { at: 0, parts: [], found: k, lines: [4, 5, 6, 7, 8] });
    end([`Có <b>${num(k)}</b> cách cắt.`, `There ${k === 1 ? "is" : "are"} <b>${numE(k)}</b> way${es(k)} to cut.`], ["Nhiều nhất <b>2ⁿ⁻¹</b> cách, chép mỗi cách mất O(n). Bảng pal tính trước nên hỏi một đoạn chỉ mất O(1).", "At most <b>2ⁿ⁻¹</b> ways, copying each takes O(n). The table pal is filled first, so asking about a piece takes O(1)."], ["“Liệt kê tất cả” là <b>quay lui</b>: chọn, đi tiếp, rồi bỏ chọn. Loại nhánh hỏng càng sớm càng tốt. Bài 93 cũng cắt chuỗi như vậy.", "“List all” means <b>backtracking</b>: choose, go on, undo. Drop bad branches as early as you can. Problem 93 cuts a string the same way."], { at: 0, parts: [], found: k, tree: toy, seen: par.map((_, i) => i) });
    return { answer, steps, s, n, par, lab, good, res, toy };
  },

  draw(st, g, { s, n, par, lab, good, res, toy }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const L = [...s].slice(0, 16), own = []; st.parts.forEach((p, i) => { for (const _ of p) own.push(i); });
    y += 4;
    const R = cells("c", L, (v, i) => (i < own.length ? (own[i] % 2 ? "g3" : "g0") : "line"), { max: 46, h: 34, idx: false });
    let a = 0; st.parts.forEach((p, i) => { a += p.length; if (a < L.length) g.line("cut" + a, (R.X(a - 1) + R.X(a)) / 2, R.y - 23, (R.X(a - 1) + R.X(a)) / 2, R.y + 23, { c: "g1", w: 3, layer: 2 }); });
    y += 4;
    if (toy && st.tree) tree("t", par, (i) => (!st.tree || !st.seen.includes(i) ? "line-" : st.now && st.now.includes(i) ? (st.bad ? "red#" : "g1#!") : !good[i] ? "red~" : i === 0 ? "line" : "g0"), { t: (i) => (i ? (st.seen.includes(i) ? lab[i] : "") : "•"), size: 12, r: 16, dy: 46, gap: 62, e: (i) => (!st.tree || !st.seen.includes(i) ? "line-" : !good[i] ? "red~" : "g0") });
    if (st.found || st.tree) note("w", ["các cách tìm được", "ways found so far"], { size: 13 });
    if (st.found) chips("r", res.slice(0, st.found), (v, i) => (st.full && i === st.found - 1 ? "g2#" : "g2"), { size: 14, h: 28 });
    g.text("floor", 0, y, "");
  },
};
