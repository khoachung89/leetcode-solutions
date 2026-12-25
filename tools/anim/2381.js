const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2381, Shifting Letters II. Mark only the two ends of every shift, a change where it starts and the opposite right after it stops. One running sum then tells how far each letter moves in total. Viewers play, pause, step or scrub, switch language, change speed and try random short words with a few shifts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["planet", [[0, 3, 1], [2, 5, 0], [1, 4, 1], [3, 5, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abc", [[0, 1, 0], [1, 2, 1], [0, 2, 1]]] },
    ex1: { name: ["Vòng qua z", "Wrapping past z"], input: ["azzy", [[0, 0, 0], [1, 3, 1], [2, 3, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8); return [arr(n, () => "abcdefghijklmnopqrstuvwxyz"[r(0, 25)]).join(""), arr(r(1, 5), () => { const a = r(0, n - 1); return [a, r(a, n - 1), r(0, 1)]; })];
  },
  code: [
    ["đổi = [0, 0, …, 0]          (dài n + 1)", "change = [0, 0, …, 0]          (length n + 1)"],
    ["với mỗi thao tác (a, b, hướng):   δ = +1 nếu tiến,   −1 nếu lùi", "for each shift (a, b, direction):   δ = +1 forward,   −1 backward"],
    ["    đổi[a] += δ;     đổi[b + 1] −= δ", "    change[a] += δ;     change[b + 1] −= δ"],
    ["tổng = 0;   với mỗi vị trí i:   tổng += đổi[i]", "total = 0;   for each position i:   total += change[i]"],
    ["    chữ thứ i đi tổng bước          (theo vòng 26 chữ)", "    letter i moves by total          (around the 26 letters)"],
    ["trả về chuỗi mới", "return the new string"],
  ],

  record([s, Z]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, F = Array(n + 1).fill(0), T = [], sg = (v) => (v > 0 ? "+" + v : String(v).replace("-", "−")), sm = n <= 10 && Z.length <= 8; Z.forEach(([a, b, d]) => { const e = d ? 1 : -1; F[a] += e; F[b + 1] -= e; if (sm) T.push({ a, b, d, F: [...F] }); }); const S = [], ch = (c, k) => String.fromCharCode(97 + ((((c.charCodeAt(0) - 97 + k) % 26) + 26) % 26)); let t = 0; for (let i = 0; i < n; i++) { t += F[i]; S.push(t); } const answer = [...s].map((c, i) => ch(c, S[i])).join(""), work = Z.reduce((q, [a, b]) => q + b - a + 1, 0);
    push(0, ["Dịch từng đoạn chữ cái", "Shift stretches of letters"], ["Mỗi thao tác đẩy mọi chữ trong một đoạn <b>tiến hoặc lùi 1</b> trong bảng chữ cái. Sau z quay lại a.", "Each shift moves every letter in a stretch <b>one step forward or back</b>. After z comes a."], { ops: true });
    push(0, sm ? [`Kết quả: ${answer}`, `The result: ${answer}`] : ["Chuỗi sau mọi thao tác", "The string after all shifts"], ["Chữ nào cũng chỉ cần biết <b>tổng số bước</b> của mình.", "Each letter only needs its <b>total number of steps</b>."], { ops: true, R: n });
    push(1, ["Làm từng thao tác một?", "Do every shift in full?"], [`Phải dịch tổng cộng <b>${num(work)}</b> lượt chữ. Với 50.000 thao tác trên chuỗi 50.000 chữ thì tới hàng tỉ lượt.`, `That moves <b>${numE(work)}</b> letter${es(work)}. With 50,000 shifts on 50,000 letters it is billions.`], { ops: true });
    push(2, ["Chỉ ghi ở hai đầu đoạn", "Mark only the two ends"], ["Ghi δ ở <b>chỗ bắt đầu</b> và −δ ở <b>ngay sau chỗ kết thúc</b>.", "Write δ <b>where it starts</b> and −δ <b>right after it ends</b>."], { F: Array(n + 1).fill(0), lines: [0] });
    if (sm) { T.forEach((q) => push(2, [`${q.d ? "Tiến" : "Lùi"} đoạn ${q.a}…${q.b}`, `${q.d ? "Forward" : "Backward"} on ${q.a}…${q.b}`], [`Ô ${q.a}: <b>${q.d ? "+1" : "−1"}</b>, ô ${q.b + 1}: <b>${q.d ? "−1" : "+1"}</b>. Chỉ hai phép tính.`, `Cell ${q.a}: <b>${q.d ? "+1" : "−1"}</b>, cell ${q.b + 1}: <b>${q.d ? "−1" : "+1"}</b>. Just two operations.`], { F: q.F, op: [q.a, q.b, q.d], lines: [1, 2] }));
    for (let i = 0; i < n; i++) push(2, [`${s[i]} đi ${sg(S[i])} thành ${answer[i]}`, `${s[i]} moves ${sg(S[i])} to ${answer[i]}`], [`Tổng dồn tới ô ${i}: <b>${sg(S[i])}</b>.`, `Running total at cell ${i}: <b>${sg(S[i])}</b>.`], { F, S: i + 1, R: i + 1, i, lines: [3, 4] }); }
    else push(2, ["Cộng dồn từ trái sang", "Add up from the left"], ["Tổng dồn ở mỗi ô là số bước của chữ đó.", "The running total is how far each letter moves."], { lines: [1, 2, 3, 4] });
    end([sm ? `Chuỗi mới: <b>${answer}</b>.` : `Đã dịch xong <b>${num(n)}</b> chữ.`, sm ? `The new string: <b>${answer}</b>.` : `All <b>${numE(n)}</b> letters shifted.`], ["Mỗi thao tác 2 phép, rồi một lượt cộng dồn: <b>O(n + m)</b>.", "Two operations per shift, then one pass: <b>O(n + m)</b>."], ["Cộng vào cả đoạn nhiều lần? <b>Ghi hai đầu</b>, rồi cộng dồn.", "Adding to whole ranges? <b>Mark the ends</b>, then take running sums."], { F, S: n, R: n, lines: [5] });
    return { answer, steps, s: sm ? s : "", Z: sm ? Z : [], S: sm ? S : [], sm, n, answer };
  },

  draw(st, g, { s, Z, S, sm, n, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const sw = 58, cw = Math.min(38, (W - 12 - sw) / (n + 1)), x0 = W / 2 - (sw + cw * (n + 1)) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, sg = (v) => (v > 0 ? "+" + v : String(v).replace("-", "−")), fs = Math.min(15, cw * 0.5); const row = (k, cy, lab, f, m) => { g.text("lb" + k, x0 - sw / 2 - 2, cy, lab, { size: 12.5, c: "soft" }); for (let i = 0; i < m; i++) { const q = f(i); if (q) g.box(k + i, X(i), cy, cw - 4, 28, { t: q[0], size: fs, bold: true, r: 5, c: q[1], fill: q[1] === "line" ? "none" : q[1] === "" ? "pane" : "tint", on: !!q[2], dash: !!q[3] }); } }; for (let i = 0; i <= n; i++) g.text("ix" + i, X(i), y + 6, String(i), { size: 11.5, c: "soft" }); y += 18; const y1 = y + 14; row("s", y1, ["chữ", "letter"], (i) => [s[i], st.i === i || (st.op && i >= st.op[0] && i <= st.op[1]) ? "g0" : "soft", st.i === i], n); y = y1 + 22; if (st.ops) Z.forEach(([a, b, d], k) => { const cy = y + 10 + k * 22, xa = X(a) - cw / 2 + 4, xb = X(b) + cw / 2 - 4; g.box("o" + k, (xa + xb) / 2, cy, xb - xa, 18, { t: d ? "+1" : "−1", size: 12, bold: true, r: 5, c: d ? "g2" : "g1", fill: "tint" }); }); if (st.ops) y += Z.length * 22 + 8; if (st.op) { const [a, b, d] = st.op; g.box("op", (X(a) + X(b)) / 2, y + 10, X(b) - X(a) + cw - 8, 18, { t: d ? "+1" : "−1", size: 12, bold: true, r: 5, c: d ? "g2" : "g1", fill: "tint", on: true }); } if (st.F) { const yf = y + 42; row("f", yf, ["đổi", "change"], (i) => [sg(st.F[i]), st.F[i] ? "g3" : "", (st.op && (i === st.op[0] || i === st.op[1] + 1)) || st.i === i], n + 1); row("t", yf + 34, ["tổng", "total"], (i) => (i < (st.S || 0) ? [sg(S[i]), "g1", st.i === i] : ["", "line", false, true]), n); y = yf + 34 + 20; } if (st.R != null || st.F) { row("r", y + 14, ["kết quả", "result"], (i) => (i < (st.R || 0) ? [answer[i], "g2", st.i === i] : ["", "line", false, true]), n); y += 36; } }
    if (st.done) ans([sm ? answer : answer.slice(0, 12) + "…", sm ? answer : answer.slice(0, 12) + "…"]);
    g.text("floor", 0, y, "");
  },
};
