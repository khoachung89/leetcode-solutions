const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1540, Can Convert String in K Moves. Each move number is used once. Positions that need the same shift must queue: the first takes move d, the next has to wait for d + 26, then d + 52. Only the last in line has to fit within k. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aazby", "ccadc", 30] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["input", "ouput", 9] },
    ex1: { name: ["Vừa đủ lượt", "Just enough moves"], input: ["aazby", "ccadc", 54] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return (() => { const n = r(1, 7), w = () => arr(n, () => "abcz"[r(0, 3)]).join(""); return [w(), w(), r(0, 60)]; })();
  },
  code: [
    ["độ dài khác nhau:   trả về sai", "lengths differ:   return false"],
    ["đã dùng[d] = 0 với mọi lượng dịch d", "used[d] = 0 for every shift d"],
    ["với mỗi vị trí:", "for each position:"],
    ["    d = (chữ của t − chữ của s) mod 26;     d = 0 thì bỏ qua", "    d = (letter of t − letter of s) mod 26;     skip if d = 0"],
    ["    lượt cần = d + 26 × đã dùng[d]", "    move needed = d + 26 × used[d]"],
    ["    lượt cần > k:   trả về sai", "    move needed > k:   return false"],
    ["    đã dùng[d] + 1", "    used[d] + 1"],
    ["trả về đúng", "return true"],
  ],

  record([s, t, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, T = [], U = {}, same = n === t.length; let answer = same, mx = 0, md = 0; if (same) for (let i = 0; i < n; i++) { const d = (t.charCodeAt(i) - s.charCodeAt(i) + 26) % 26; md = Math.max(md, d); if (!d) { T.push({ i, d, m: 0 }); continue; } const u = U[d] || 0, m = d + 26 * u; U[d] = u + 1; const bad = m > k; if (n <= 9 || bad) T.push({ i, d, u, m, bad }); mx = Math.max(mx, m); if (bad) { answer = false; break; } }
    const sm = n <= 9 && t.length <= 9, D = same && sm ? [...s].map((c, i) => (t.charCodeAt(i) - c.charCodeAt(0) + 26) % 26) : [], all = D.some((d) => d) ? Math.max(...D) : 0, G = [...new Set(D.filter((d) => d))].sort((a, b) => a - b).slice(0, 4);
    push(0, ["Mỗi lượt chỉ dùng một lần", "Each move is used only once"], [`Có các lượt số 1 đến ${num(k)}. Lượt số <b>i</b> đẩy <b>một chữ</b> tiến lên i bước (sau z là a), mỗi chữ chỉ được đẩy một lần. Biến được dòng trên thành dòng dưới không?`, `Moves are numbered 1 to ${numE(k)}. Move <b>i</b> shifts <b>one letter</b> forward i steps (after z comes a), and each letter is shifted at most once. Can the top row become the bottom one?`], { k: 0 });
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], !same ? ["Hai chuỗi dài khác nhau, không cách nào biến được.", "The lengths differ, so it can never work."] : answer ? (mx ? [`Lượt lớn nhất phải dùng là ${num(mx)}, không quá ${num(k)}.`, `The largest move needed is ${numE(mx)}, within ${numE(k)}.`] : ["Hai chuỗi giống hệt nhau, không cần lượt nào.", "The two strings are equal, no move is needed."]) : [`Có chữ phải chờ tới lượt ${num(mx)}, quá ${num(k)}.`, `Some letter must wait for move ${numE(mx)}, beyond ${numE(k)}.`], { k: 0, sh: 1 });
    push(1, ["Chỉ xem mỗi chữ cần mấy bước?", "Just check how many steps each needs?"], same && !answer && md && sm && all <= k ? [`Chữ nào cũng chỉ cần nhiều nhất ${all} bước, không quá ${num(k)}. Nhưng <b>một lượt chỉ dùng cho một chữ</b>, nên kết luận "được" là sai.`, `No letter needs more than ${all} steps, within ${numE(k)}. But <b>one move serves one letter only</b>, so answering "yes" would be wrong.`] : ["Hai chữ cùng cần 2 bước <b>không dùng chung</b> lượt số 2 được.", "Two letters that both need 2 steps <b>cannot share</b> move number 2."], { k: 0, sh: 1 });
    push(2, ["Cùng số bước thì xếp hàng", "Same number of steps: queue up"], ["Cứ <b>26 bước</b> là quay lại chữ cũ. Nên cần d bước thì dùng được các lượt <b>d, d + 26, d + 52, …</b>, mỗi chữ lấy một lượt.", "Every <b>26 steps</b> brings you back. So a shift of d can use moves <b>d, d + 26, d + 52, …</b>, one for each letter."], { k: 0, sh: 1, q: 1, lines: [0, 1] });
    if (sm && same) T.forEach((x, j) => { const f = { k: j + 1, sh: 1, q: 1, i: x.i }; if (!x.d) push(2, [`Chữ thứ ${x.i + 1}: đã khớp`, `Letter ${x.i + 1}: already right`], ["Không cần lượt nào.", "No move needed."], { ...f, lines: [2, 3] }); else push(2, x.bad ? [`Cần lượt ${x.m}, quá ${num(k)}`, `Needs move ${x.m}, beyond ${numE(k)}`] : [`Cần ${x.d} bước: lấy lượt ${x.m}`, `Needs ${x.d}: take move ${x.m}`], x.u ? [`Đã có ${x.u} chữ khác cần ${x.d} bước, nên phải chờ: ${x.d} + 26 × ${x.u} = <b>${x.m}</b>.`, `${x.u} earlier letter${x.u === 1 ? "" : "s"} needed ${x.d} too, so it waits: ${x.d} + 26 × ${x.u} = <b>${x.m}</b>.`] : [`Chữ đầu tiên cần ${x.d} bước, dùng ngay lượt <b>${x.m}</b>.`, `The first letter needing ${x.d}, so it uses move <b>${x.m}</b> itself.`], { ...f, bad: x.bad, lines: x.bad ? [2, 3, 4, 5] : [2, 3, 4, 6] }); }); else push(2, same ? ["Một lượt qua hai chuỗi", "One pass over both strings"] : ["Dài khác nhau là loại ngay", "Different lengths: rejected at once"], same ? ["Chỉ cần 26 bộ đếm.", "Only 26 counters are needed."] : ["Dịch chữ không làm đổi độ dài.", "Shifting letters never changes the length."], { k: 0, sh: 1, lines: same ? [2, 3, 4, 5, 6] : [0] });
    end([answer ? "<b>Được</b>." : "<b>Không được</b>.", answer ? "<b>Yes</b>." : "<b>No</b>."], ["Một lượt với 26 bộ đếm: <b>O(n)</b>.", "One pass with 26 counters: <b>O(n)</b>."], ["Không cần thử từng lượt: <b>đếm</b> xem mỗi loại có bao nhiêu chữ tranh nhau.", "No need to simulate the moves: <b>count</b> how many letters compete for each kind."], { k: T.length, sh: 1, q: 1, bad: !answer, lines: [answer ? 7 : same ? 5 : 0] });
    return { answer, steps, s: sm ? s : "", t: sm ? t : "", T: sm ? T : [], D, G, n, m: t.length, k, sm, same, answer };
  },

  draw(st, g, { s, t, T, D, G, n, m, k, sm, same, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const N = Math.max(n, m), u = Math.min(46, (W - 20) / N), x0 = W / 2 - (N * u) / 2, X = (i) => x0 + (i + 0.5) * u, y0 = y + 22, y1 = y0 + 74, on = (i) => st.i === i; [...s].forEach((c, i) => g.box("a" + i, X(i), y0, u - 7, 34, { t: c, size: 18, bold: true, r: 7, c: on(i) ? (st.bad ? "red" : "g1") : "g0", fill: "tint", on: on(i) })); [...t].forEach((c, i) => { g.box("t" + i, X(i), y1, u - 7, 34, { t: c, size: 18, bold: true, r: 7, c: on(i) ? (st.bad ? "red" : "g1") : "g3", fill: "tint", on: on(i) }); if (same && st.sh) g.text("d" + i, X(i), (y0 + y1) / 2 + 5, D[i] ? "+" + D[i] : "=", { size: 14.5, bold: on(i), c: on(i) ? (st.bad ? "red" : "g1") : "soft" }); }); y = y1 + 26; if (st.q && G.length) { const dn = T.slice(0, st.k), h = 34; G.forEach((d, q) => { const yy = y + 16 + q * h, bw = 48, mm = 4, xl = W / 2 - 112; g.text("l" + q, xl, yy + 5, "+" + d, { size: 15, bold: true, c: "soft" }); for (let e = 0; e < mm; e++) { const mv = d + 26 * e, hit = dn.find((x) => x.m === mv), cur = hit && hit.i === st.i, over = mv > k; g.box("m" + q + "_" + e, xl + 52 + e * 56, yy, bw, 27, { t: String(mv), size: 14, bold: !!hit, r: 7, c: hit ? (hit.bad ? "red" : cur ? "g1" : "g2") : "line", fill: hit ? "tint" : "pane", dash: over, dim: over && !hit, on: !!cur || (hit && hit.bad) }); } }); y += G.length * h + 6; note("lg", [`viền đứt: lượt quá ${k}`, `dashed: moves beyond ${k}`], { size: 13.5 }); } }
    if (st.done) ans(answer ? ["Được", "Yes"] : ["Không được", "No"]);
    g.text("floor", 0, y, "");
  },
};
