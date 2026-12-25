const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1482, Minimum Number of Days to Make m Bouquets. If a day is late enough, every later day is too, because flowers never close. So guess a day, count the bouquets of neighboring open flowers, and halve the range of days. Viewers play, pause, step or scrub, switch language, change speed and try random rows of flowers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 8, 5, 4, 9, 2, 6, 6], 2, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 10, 3, 10, 2], 3, 1] },
    ex1: { name: ["Không đủ hoa", "Not enough flowers"], input: [[1, 10, 3, 10, 2], 3, 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), k = r(1, Math.min(3, n)); return [arr(n, () => r(1, 10)), r(1, Math.max(1, Math.floor(n / k) + (r(0, 5) ? 0 : 1))), k];
  },
  code: [
    ["m × k > số hoa:   trả về −1", "m × k > number of flowers:   return −1"],
    ["sớm = ngày nở nhỏ nhất,     muộn = ngày nở lớn nhất", "early = first bloom day,     late = last bloom day"],
    ["lặp khi sớm < muộn:     thử ngày giữa", "while early < late:     try the middle day"],
    ["    đếm bó:     cứ k bông liền nhau đã nở thì cắt một bó", "    count bouquets:     cut one at every k open flowers in a row"],
    ["    đủ m bó:     muộn = ngày giữa", "    m or more:     late = middle"],
    ["    thiếu:     sớm = ngày giữa + 1", "    too few:     early = middle + 1"],
    ["trả về sớm", "return early"],
  ],

  record([B, m, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = B.length, sm = n <= 9 && Math.max(...B) <= 12, ct = (d) => { const S = []; let run = 0; B.forEach((b, i) => { run = b <= d ? run + 1 : 0; if (run === k) { S.push(i - k + 1); run = 0; } }); return S; }, T = []; let lo = Math.min(...B), hi = Math.max(...B), answer = -1; const L0 = lo, H0 = hi, can = m * k <= n, st = {}; if (can) { while (lo < hi) { const d = (lo + hi) >> 1, S = ct(d), ok = S.length >= m; for (let q = L0; sm && q <= H0; q++) if (ok ? q >= d : q <= d) st[q] = ok ? 1 : 0; T.push({ d, S, ok, z: { ...st }, lo, hi }); if (ok) hi = d; else lo = d + 1; } answer = lo; } const F = can ? ct(answer) : [], so = [...B].sort((a, b) => a - b), nv = can ? so[m * k - 1] : 0, fz = {}; for (let q = L0; sm && q <= H0; q++) fz[q] = q >= answer ? 1 : 0;
    push(0, [`Cần ${num(m)} bó, mỗi bó ${num(k)} bông liền nhau`, `${numE(m)} bouquet${es(m)} of ${numE(k)} flower${es(k)} in a row`], ["Mỗi số là <b>ngày bông đó nở</b>. Hoa đã nở thì không tàn. Ngày sớm nhất cắt đủ số bó là ngày nào?", "Each number is <b>the day that flower opens</b>. Open flowers stay open. What is the first day with enough bouquets?"], {});
    push(0, can ? [`Sớm nhất là ngày ${num(answer)}`, `Day ${numE(answer)} at the earliest`] : ["Không bao giờ đủ: −1", "Never enough: −1"], can ? ["Các bó được khoanh lại.", "The bouquets are circled."] : [`Cần ${num(m)} × ${num(k)} = ${num(m * k)} bông mà chỉ có ${num(n)}.`, `${numE(m)} × ${numE(k)} = ${numE(m * k)} flowers needed, only ${numE(n)} there.`], can ? { d: answer, S: F, ok: true } : {});
    push(1, ["Đợi đủ số bông là xong?", "Just wait for enough flowers?"], can && nv < answer ? [`Ngày ${num(nv)} đã có ${num(m * k)} bông nở, nhưng chúng <b>không đứng liền nhau</b> nên chưa đủ bó.`, `By day ${numE(nv)}, ${numE(m * k)} flowers are open, but they are <b>not next to each other</b>, so there are too few bouquets.`] : ["Chưa chắc: các bông đã nở phải <b>đứng liền nhau</b> mới thành bó.", "Not quite: open flowers must <b>stand side by side</b> to make a bouquet."], can && nv < answer ? { d: nv, S: ct(nv), ok: false } : {});
    push(2, can ? ["Đoán một ngày rồi kiểm tra", "Guess a day and check it"] : ["Kiểm tra số hoa trước", "Check the number of flowers first"], can ? ["Ngày d làm được thì ngày sau <b>cũng làm được</b>. Vậy chia đôi khoảng ngày: đủ thì thử sớm hơn, thiếu thì thử muộn hơn.", "If day d works, <b>so does any later day</b>. So halve the range of days: enough, try earlier; too few, try later."] : ["Thiếu hoa thì đợi bao lâu cũng vô ích.", "With too few flowers, waiting never helps."], { z: can ? {} : null, lines: can ? [0, 1] : [0] });
    if (can && sm) T.forEach((t) => push(2, [`Thử ngày ${t.d}: ${t.S.length} bó, ${t.ok ? "đủ" : "thiếu"}`, `Try day ${t.d}: ${t.S.length} bouquet${es(t.S.length)}, ${t.ok ? "enough" : "too few"}`], t.ok ? [`Các ngày sau ngày ${t.d} khỏi thử. Tìm xem có ngày sớm hơn không.`, `No need to try days after ${t.d}. Look for an earlier one.`] : [`Các ngày trước ngày ${t.d} cũng thiếu. Phải muộn hơn.`, `Days before ${t.d} fall short too. It must be later.`], { d: t.d, S: t.S, ok: t.ok, z: t.z, lines: t.ok ? [2, 3, 4] : [2, 3, 5] })); else if (can) push(2, ["Chia đôi khoảng ngày", "Halve the range of days"], [`Chỉ ${num(T.length)} lần thử.`, `Just ${numE(T.length)} tries.`], { lines: [2, 3, 4, 5] });
    end(can ? [`Ngày <b>${num(answer)}</b>.`, `Day <b>${numE(answer)}</b>.`] : ["Không bao giờ đủ: <b>−1</b>.", "Never enough: <b>−1</b>."], ["Mỗi lần thử quét cả hàng, khoảng 30 lần: <b>O(n log D)</b>.", "Each try scans the row, about 30 tries: <b>O(n log D)</b>."], ["Hỏi \"sớm nhất khi nào thì được\" mà được rồi sẽ mãi được? <b>Chia đôi đáp án</b>.", "\"What is the earliest that works\", and once it works it keeps working? <b>Halve the answer range</b>."], can ? { d: answer, S: F, ok: true, z: fz, lines: [6] } : { lines: [0] });
    return { answer, steps, B: sm ? B : [], k, L0, H0, n, sm, answer };
  },

  draw(st, g, { B, k, L0, H0, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều hoa để vẽ)", "(too many flowers to draw)"]); else { const u = Math.min(46, (W - 20) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y0 = y + 26, r = Math.min(18, u / 2 - 3); (st.S || []).forEach((s, q) => g.box("bq" + q, (X(s) + X(s + k - 1)) / 2, y0, k * u - 2, 48, { t: "", r: 14, c: st.ok ? "g2" : "g1", fill: "none", layer: 0, edge: 2.5 })); B.forEach((v, i) => { const op = st.d != null && v <= st.d, inB = (st.S || []).some((s) => i >= s && i < s + k); g.box("f" + i, X(i), y0, 2 * r, 2 * r, { t: String(v), size: 16, bold: true, r, c: op ? (inB ? (st.ok ? "g2" : "g1") : "g3") : st.d != null ? "line" : "g0", fill: op || st.d == null ? "tint" : "pane" }); }); y = y0 + 32; if (st.z) { const D = H0 - L0 + 1, v = Math.min(36, (W - 76) / D), xs = W / 2 - (D * v) / 2 + 24; g.text("nl", xs - 24, y + 16, ["ngày", "day"], { size: 13.5, c: "soft" }); for (let d = L0; d <= H0; d++) { const z = st.z[d]; g.box("d" + d, xs + (d - L0 + 0.5) * v, y + 16, v - 4, 29, { t: String(d), size: 14, bold: st.d === d, r: 6, c: z === 1 ? "g2" : z === 0 ? "red" : "line", fill: z == null ? "pane" : "tint", on: st.d === d }); } y += 38; note("lg", ["đỏ: thiếu bó, xanh: đủ bó", "red: too few, green: enough"], { size: 13 }); } }
    if (st.done) ans(answer < 0 ? ["−1", "−1"] : [`ngày ${answer}`, `day ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
