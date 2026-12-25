const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1583, Count Unhappy Friends. The question is always who someone likes more. Look only at the friends a person ranks above their partner, and ask whether one of them feels the same way back. Viewers play, pause, step or scrub, switch language, change speed and try random preference lists and pairs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[2, 1, 4, 3, 5], [3, 0, 5, 2, 4], [0, 3, 5, 4, 1], [2, 4, 1, 0, 5], [5, 0, 2, 1, 3], [1, 2, 4, 0, 3]], [[0, 1], [2, 3], [4, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[1, 2, 3], [3, 2, 0], [3, 1, 0], [1, 2, 0]], [[0, 1], [2, 3]]] },
    ex1: { name: ["Ai cũng không vui", "Everyone is unhappy"], input: [4, [[1, 3, 2], [2, 3, 0], [1, 3, 0], [0, 2, 1]], [[1, 3], [0, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = 2 * r(1, 3), sh = (q) => { for (let i = q.length - 1; i > 0; i--) { const j = r(0, i); [q[i], q[j]] = [q[j], q[i]]; } return q; }, all = Array.from({ length: n }, (_, i) => i), o = sh(all.slice()); return [n, all.map((x) => sh(all.filter((z) => z !== x))), arr(n / 2, () => 0).map((_, i) => [o[2 * i], o[2 * i + 1]])];
  },
  code: [
    ["hạng[a][b] = b đứng thứ mấy     trong danh sách của a", "rank[a][b] = where b stands     in a's list"],
    ["với mỗi x     (đang ghép với y):", "for each x     (paired with y):"],
    ["    với mỗi u đứng trước y     trong danh sách của x:", "    for each u before y     in x's list:"],
    ["        u cũng thích x hơn     người đang ghép với u", "        u also likes x more     than u's own partner"],
    ["            → x không vui,     sang người khác", "            → x is unhappy,     go to the next"],
    ["trả về số người không vui", "return how many are unhappy"],
  ],

  record([n, L, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const rk = L.map((l) => { const o = []; l.forEach((v, i) => { o[v] = i; }); return o; }), pa = []; Q.forEach(([a, b]) => { pa[a] = b; pa[b] = a; }); let answer = 0; const T = [], U = []; for (let x = 0; x < n; x++) { const k = rk[x][pa[x]], tr = []; let by = -1; for (let i = 0; i < k; i++) { const u = L[x][i], ok = rk[u][x] < rk[u][pa[u]]; tr.push(u); if (ok) { by = u; break; } } if (by >= 0) { answer++; U.push(x); } if (n <= 6) T.push({ x, y: pa[x], tr, by, k, c: answer, U: U.slice() }); } const sm = n <= 6, nt = pa.filter((y, x) => rk[x][y] > 0).length;
    push(0, ["Ai không vui với cặp của mình?", "Who is unhappy with their pair?"], ["Mỗi hàng là một người và những người họ thích, <b>thích nhất đứng trước</b>. x không vui nếu có u mà x thích u hơn bạn ghép của mình, <b>và u cũng</b> thích x hơn bạn ghép của u.", "Each row is a person and who they like, <b>favorite first</b>. x is unhappy if there is some u where x prefers u to their partner <b>and u also</b> prefers x to theirs."], {});
    push(0, [`${num(answer)} người không vui`, `${numE(answer)} ${answer === 1 ? "person is" : "people are"} unhappy`], answer ? [`Đó là: ${n <= 8 ? U.join(", ") : `${num(U.length)} người`}.`, `They are: ${n <= 8 ? U.join(", ") : `${numE(U.length)} people`}.`] : ["Ai cũng ổn.", "Everyone is fine."], { U, fin: true });
    push(1, ["Không được ghép với người thích nhất?", "Not paired with the favorite?"], nt > answer ? [`Có ${num(nt)} người như vậy, nhưng chỉ ${num(answer)} người không vui. Phải <b>cả hai phía cùng muốn</b> mới tính.`, `${numE(nt)} ${nt === 1 ? "is" : "are"} in that spot, but only ${numE(answer)} ${answer === 1 ? "is" : "are"} unhappy. It counts only when <b>both sides want it</b>.`] : ["Chưa đủ: phải <b>cả hai phía cùng muốn</b> mới tính.", "Not enough: it counts only when <b>both sides want it</b>."], {});
    push(2, ["Lập bảng thứ hạng trước", "Build a rank table first"], ["Muốn biết a thích b hay c hơn thì <b>so hai con số</b>. Với mỗi x, chỉ cần xét những người đứng <b>trước</b> bạn ghép của x.", "To know whom a likes more, <b>compare two numbers</b>. For each x, only look at those <b>before</b> x's partner."], { lines: [0] });
    if (sm) T.forEach((t) => push(2, t.by >= 0 ? [`Người ${t.x}: không vui`, `Person ${t.x}: unhappy`] : [`Người ${t.x}: ổn`, `Person ${t.x}: fine`], t.k === 0 ? [`Đang ghép với ${t.y}, đúng người thích nhất.`, `Paired with ${t.y}, the favorite.`] : t.by >= 0 ? [`${t.x} thích ${t.by} hơn ${t.y}, và ${t.by} cũng thích ${t.x} hơn ${pa[t.by]}. Tổng: <b>${t.c}</b>.`, `${t.x} prefers ${t.by} to ${t.y}, and ${t.by} prefers ${t.x} to ${pa[t.by]}. Total: <b>${t.c}</b>.`] : [`Thích hơn ${t.y}: ${t.tr.join(", ")}. Nhưng ${t.tr.length > 1 ? "không ai" : t.tr[0]} ${t.tr.length > 1 ? "" : "không "}thích ${t.x} hơn bạn ghép của mình.`, `Likes more than ${t.y}: ${t.tr.join(", ")}. But ${t.tr.length > 1 ? "none of them prefers" : `${t.tr[0]} does not prefer`} ${t.x} to their own partner.`], { x: t.x, tr: t.tr, by: t.by, U: t.U, lines: t.by >= 0 ? [1, 2, 3, 4] : t.k ? [1, 2, 3] : [1] })); else push(2, ["Xét từng người", "Go person by person"], ["Gặp một u thỏa điều kiện là dừng.", "Stop at the first u that fits."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> người không vui.`, `<b>${numE(answer)}</b> unhappy.`], ["Lập bảng và duyệt danh sách: <b>O(n²)</b>.", "Building the table and scanning lists: <b>O(n²)</b>."], ["So sánh thứ hạng nhiều lần? <b>Đảo danh sách thành bảng vị trí</b> để so tức thì.", "Comparing ranks often? <b>Turn the lists into a position table</b> for instant checks."], { U, fin: true, lines: [5] });
    return { answer, steps, n, L: sm ? L : [], pa, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, L, pa, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều người để vẽ)", "(too many people to draw)"]); else { const U = st.U || []; table("t", L, (v, i, j) => { const pr = v === pa[i]; if (st.x === i) return v === st.by ? "red!" : (st.tr || []).includes(v) ? "g1!" : pr ? "g2!" : "-"; if (st.x != null && (st.tr || []).includes(i)) return v === st.x ? (i === st.by ? "red!" : "g1!") : pr ? "g2" : ""; return pr ? "g2" : ""; }, { side: L.map((_, i) => (U.includes(i) ? `${i} ✗` : String(i))), sw: 34, max: 52, h: 33, size: 17 }); note("lg", ["xanh: người đang ghép cặp", "green: the current partner"], { size: 14 }); }
    if (st.done) ans([`${out} người`, outE]);
    g.text("floor", 0, y, "");
  },
};
