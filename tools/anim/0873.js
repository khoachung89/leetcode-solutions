const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 873, Length of Longest Fibonacci Subsequence. The last two numbers of such a run fix the one before them, so keep the best length for every pair (last but one, last). Viewers play, pause, step or scrub, switch language, change speed and try random up to eight increasing numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 5, 6, 9, 10, 14, 23]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6, 7, 8]] },
    ex1: { name: ["Không có dãy nào", "No run at all"], input: [[1, 3, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const s = new Set(), n = r(3, 8); while (s.size < n) s.add(r(1, 18)); return [[...s].sort((a, b) => a - b)];
  },
  code: [
    ["bảng băm: giá trị → vị trí", "hash table: value → index"],
    ["với mỗi cặp j < k (số cuối là a[k]):", "for each pair j < k (a[k] is last):"],
    ["    trước = a[k] − a[j]", "    before = a[k] − a[j]"],
    ["    nếu trước < a[j] và có trong mảng, ở i:", "    if before < a[j] and it is in the array, at i:"],
    ["        dài[j][k] = dài[i][j] + 1", "        len[j][k] = len[i][j] + 1"],
    ["    ngược lại: dài[j][k] = 2", "    otherwise: len[j][k] = 2"],
    ["trả về số lớn nhất, 0 nếu không quá 2", "return the largest, 0 if it is only 2"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ix = new Map(A.map((v, i) => [v, i])), D = Array.from({ length: n }, () => Array(n).fill(0)); let mx = 2, bj = -1, bk = -1; for (let k = 0; k < n; k++) for (let j = 0; j < k; j++) { const p = A[k] - A[j]; D[j][k] = 2; if (p < A[j] && ix.has(p)) { D[j][k] = D[ix.get(p)][j] + 1; if (D[j][k] > mx) { mx = D[j][k]; bj = j; bk = k; } } } const answer = mx > 2 ? mx : 0, sm = n <= 9 && A[n - 1] < 1000, ch = (j, k) => { const o = [k, j]; while (true) { const p = A[k] - A[j]; if (p >= A[j] || !ix.has(p)) break; k = j; j = ix.get(p); o.push(j); } return o.reverse(); }, best = bj < 0 ? [] : ch(bj, bk), gr = [0, 1]; if (n > 1) while (ix.has(A[gr.at(-1)] + A[gr.at(-2)])) gr.push(ix.get(A[gr.at(-1)] + A[gr.at(-2)])); const w = (o) => o.slice(0, 12).map((i) => A[i]).join(", ") + (o.length > 12 ? ", …" : ""), gl = gr.length > 2 ? gr.length : 0;
    push(0, ["Dãy con kiểu Fibonacci dài nhất", "Longest Fibonacci-like run"], ["Mảng tăng dần. Chọn vài số, giữ thứ tự, sao cho <b>từ số thứ ba trở đi, mỗi số bằng tổng hai số chọn ngay trước nó</b>. Dài nhất được bao nhiêu (ít nhất 3)?", "The array increases. Pick some numbers in order so that <b>from the third on, each is the sum of the two picked before it</b>. How long can it be (at least 3)?"], { k: 0 });
    push(0, answer ? [`Dài nhất là ${num(answer)}`, `The longest has ${numE(answer)}`] : ["Không có dãy nào", "There is none"], answer ? [`Dãy <b>${w(best)}</b>.`, `The run <b>${w(best)}</b>.`] : ["Không có ba số nào hợp nhau, trả về 0.", "No three numbers fit together, return 0."], { k: 0, ch: best });
    push(1, ["Cứ bắt đầu bằng hai số đầu?", "Just start with the first two?"], gl < answer ? [gl ? `${w(gr)} chỉ dài <b>${num(gl)}</b>, chưa phải ${num(answer)}. Phải xét <b>mọi cặp</b> số.` : `${A[0]} + ${A[1]} không có trong mảng nên chẳng được gì. Phải xét <b>mọi cặp</b> số.`, gl ? `${w(gr)} has only <b>${numE(gl)}</b>, not ${numE(answer)}. <b>Every pair</b> must be considered.` : `${A[0]} + ${A[1]} is not in the array, so that gives nothing. <b>Every pair</b> must be considered.`] : ["Ở đây thì không thiệt, nhưng dãy dài nhất có thể bắt đầu ở bất kỳ đâu. Phải xét <b>mọi cặp</b> số.", "No harm here, but the longest run can start anywhere. <b>Every pair</b> must be considered."], { k: 0, ch: gr, bad: gl < answer });
    push(2, ["Hai số cuối quyết định tất cả", "The last two decide everything"], ["Biết một số cuối là chưa đủ. Biết <b>hai số cuối</b> thì số đứng trước chỉ có thể là <b>hiệu của chúng</b>. Vậy nhớ độ dài tốt nhất cho từng cặp (áp chót, cuối).", "One last number is not enough. With the <b>last two</b>, the one before can only be <b>their difference</b>. So keep the best length for each pair (last but one, last)."], { k: 0, lines: [0] });
    if (sm) for (let k = 1; k < n; k++) { let b = 0; for (let j = 0; j < k; j++) if (D[j][k] >= D[b][k]) b = j; const f = D[b][k] > 2, p = A[k] - A[b], cnt = D.reduce((a, q, j) => a + (j < k && q[k] > 2 ? 1 : 0), 0); if (k === 1 && n > 2) continue; push(2, [`Dãy kết thúc bằng ${A[k]}`, `Runs ending in ${A[k]}`], f ? [`Áp chót là ${A[b]} thì trước đó phải là ${A[k]} − ${A[b]} = <b>${p}</b>, có trong mảng: ${D[ix.get(p)][b]} + 1 = <b>${D[b][k]}</b>. ${cnt > 1 ? `Cột này có ${cnt} cặp nối dài được.` : "Các cặp khác chỉ dài 2."}`, `With ${A[b]} before it, the one earlier must be ${A[k]} − ${A[b]} = <b>${p}</b>, which exists: ${D[ix.get(p)][b]} + 1 = <b>${D[b][k]}</b>. ${cnt > 1 ? `${cnt} pairs in this column extend a run.` : "Other pairs have length 2."}`] : ["Không hiệu nào vừa có trong mảng vừa đứng trước số áp chót: mọi cặp chỉ dài 2.", "No difference is in the array and before the last but one: every pair has length 2."], { k, cur: k, hj: f ? b : null, pi: f ? ix.get(p) : null, ch: f ? ch(b, k) : [], lines: f ? [1, 2, 3, 4] : [1, 2, 5] }); } else push(2, ["Điền bảng cho mọi cặp", "Fill the table for all pairs"], [`${num((n * (n - 1)) / 2)} cặp.`, `${numE((n * (n - 1)) / 2)} pairs.`], { k: 0, lines: [1, 2, 3, 4, 5] });
    end([`Dài nhất là <b>${num(answer)}</b>.`, `The longest length is <b>${numE(answer)}</b>.`], ["Mỗi cặp một lần tra bảng băm: <b>O(n²)</b>.", "One hash look-up per pair: <b>O(n²)</b>."], ["Hỏi <b>cần nhớ ít nhất bao nhiêu số cuối</b> để biết bước tiếp theo: đó là trạng thái của quy hoạch động.", "Ask <b>how few last items</b> tell you the next step: that is the state of the dynamic programme."], { k: n - 1, ch: best });
    return { answer, steps, A: sm ? A : [], D: sm ? D : [], n, sm, answer };
  },

  draw(st, g, { A, D, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const C = new Set(st.ch || []); cells("a", A.map(String), (v, i) => C.has(i) ? (st.bad ? "red" : i === st.cur ? "g1!" : "g2!") : i === st.cur ? "g1!" : "", { idx: false, max: 34 }); y += 4; note("l1", ["hàng: số áp chót, cột: số cuối", "row: last but one, column: last"], { size: 12.5, c: "soft" }); table("d", D.slice(0, n - 1).map((q, j) => q.slice(1).map((v, k) => (j < k + 1 && k + 1 <= st.k ? String(v) : ""))), (v, j, q) => { const k = q + 1; if (j >= k) return "-"; if (k > st.k) return ""; if (st.pi != null && j === st.pi && k === st.hj) return "g0!"; if (k === st.cur && j === st.hj) return "g1!"; return D[j][k] > 2 ? "g2" : k === st.cur ? "g1" : ""; }, { top: A.slice(1).map(String), side: A.slice(0, -1).map(String), sw: 30, max: 38, h: 26 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
