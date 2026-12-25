const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1109, Corporate Flight Bookings. A booking changes the seat count in just two places: up at its first flight, down after its last. Note only those jumps, then one running sum restores every flight. Viewers play, pause, step or scrub, switch language, change speed and try random small booking lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3, 10], [3, 6, 20], [2, 4, 5]], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 10], [2, 3, 20], [2, 5, 25]], 5] },
    ex1: { name: ["Một chuyến", "One flight"], input: [[[1, 1, 7]], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8); return [arr(r(1, 4), () => { const a = r(1, n); return [a, r(a, n), r(1, 20)]; }), n];
  },
  code: [
    ["thay đổi[1 … n + 1] = 0", "change[1 … n + 1] = 0"],
    ["với mỗi lượt đặt (đầu, cuối, ghế):", "for each booking (first, last, seats):"],
    ["    thay đổi[đầu] + ghế", "    change[first] + seats"],
    ["    thay đổi[cuối + 1] − ghế", "    change[last + 1] − seats"],
    ["đi từ chuyến 1 tới n:     cộng dồn thay đổi,     đó là số ghế của chuyến", "from flight 1 to n:     add up the changes,     that is the flight's seat count"],
  ],

  record([B, n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const d = Array(n + 2).fill(0), S = []; B.forEach(([a, b, c]) => { d[a] += c; d[b + 1] -= c; S.push([...d]); }); const answer = []; let run = 0; for (let i = 1; i <= n; i++) { run += d[i]; answer.push(run); } const v = (x) => String(x).replace("-", "−"), sm = n <= 9 && B.length <= 6 && answer.every((x) => x < 10000), tx = n <= 7 && sm ? answer.map(num).join(", ") : "✓", txE = n <= 7 && sm ? answer.map(numE).join(", ") : "✓", len = B.reduce((s, [a, b]) => s + b - a + 1, 0);
    push(0, ["Mỗi chuyến bay có bao nhiêu ghế đã đặt?", "How many seats are booked per flight?"], [`${num(B.length)} lượt đặt, mỗi lượt giữ cùng số ghế trên <b>mọi chuyến từ đầu tới cuối</b> đoạn.`, `${numE(B.length)} booking${es(B.length)}, each holding the same seats on <b>every flight from its first to its last</b>.`], { b: 0 });
    push(0, n <= 7 && sm ? [`Kết quả: ${tx}`, `Result: ${txE}`] : ["Một số cho mỗi chuyến", "One number per flight"], ["Theo thứ tự chuyến 1, 2, 3, …", "In the order of flights 1, 2, 3, …"], { b: 0 });
    push(1, ["Cộng ghế vào từng chuyến trong đoạn?", "Add the seats to every flight in the range?"], [`Ở đây ${num(len)} phép cộng. Nhưng 20.000 lượt đặt dài 20.000 chuyến là <b>400 triệu</b>.`, `${numE(len)} addition${es(len)} here. But 20,000 bookings over 20,000 flights make <b>400 million</b>.`], { b: 0 });
    push(2, ["Chỉ có hai chỗ thay đổi", "Only two places change"], ["Đi từ chuyến 1 lên, một lượt đặt <b>tăng ghế ở chuyến đầu</b> và <b>giảm ngay sau chuyến cuối</b>. Ở giữa không đổi gì.", "Going up from flight 1, a booking <b>adds seats at its first flight</b> and <b>removes them right after its last</b>. Nothing changes in between."], { b: 0, z: 1, lines: [0] });
    if (sm) { B.forEach(([a, b, c], i) => push(2, [`Lượt ${i + 1}: +${num(c)} ở ${a}, −${num(c)} ở ${b + 1}`, `Booking ${i + 1}: +${numE(c)} at ${a}, −${numE(c)} at ${b + 1}`], [b === n ? "Ô sau chuyến cuối cùng là ô phụ, để khỏi phải xét riêng." : "Chỉ hai ô, dù đoạn dài bao nhiêu.", b === n ? "The box after the last flight is a spare, so no special case is needed." : "Just two boxes, however long the range."], { b: i + 1, z: 1, d: S[i], cu: i, lines: [1, 2, 3] })); let q = 0; for (let i = 1; i <= n; i++) { const p = q; q += d[i]; push(2, [`Chuyến ${i}: ${num(p)} ${d[i] < 0 ? "−" : "+"} ${num(Math.abs(d[i]))} = ${num(q)}`, `Flight ${i}: ${numE(p)} ${d[i] < 0 ? "−" : "+"} ${numE(Math.abs(d[i]))} = ${numE(q)}`], i === 1 ? ["Cộng dồn từ trái sang.", "Add up from the left."] : [d[i] ? "Số ghế nhảy đúng theo ô thay đổi." : "Không có thay đổi, giữ nguyên.", d[i] ? "The count jumps by the change noted here." : "No change here, it stays the same."], { b: B.length, z: 1, d, r: i, lines: [4] }); } } else push(2, ["Ghi các bước nhảy, rồi cộng dồn", "Note the jumps, then add up"], [`${num(B.length)} lượt đặt, ${num(n)} chuyến.`, `${numE(B.length)} bookings, ${numE(n)} flights.`], { b: 0, z: 1, lines: [1, 2, 3, 4] });
    end(n <= 7 && sm ? [`<b>${tx}</b>`, `<b>${txE}</b>`] : [`Đã tính xong ${num(n)} chuyến.`, `All ${numE(n)} flights are done.`], ["Mỗi lượt đặt O(1), rồi một lượt cộng: <b>O(n + số lượt đặt)</b>.", "O(1) per booking, then one pass: <b>O(n + bookings)</b>."], ["<b>Sửa cả đoạn nhiều lần, đọc một lần</b>: ghi thay đổi ở hai đầu, rồi cộng dồn.", "<b>Many range updates, one reading</b>: note changes at the two ends, then add up."], sm ? { b: B.length, z: 1, d, r: n } : { b: 0 });
    return { answer, steps, B: sm ? B : [], n, sm, as: answer.map(String), tx, txE, answer };
  },

  draw(st, g, { B, n, sm, as, tx, txE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều chuyến để vẽ)", "(too many flights to draw)"]); else { const v = (x) => String(x).replace("-", "−"), sw = 64, C = n + 1, u = Math.min(44, (W - sw - 6) / C), x0 = sw + (W - sw - 6 - C * u) / 2, X = (i) => x0 + (i - 0.5) * u, fs = (t) => Math.max(11, Math.min(15, ((u - 8) / Math.max(1, t.length)) * 1.65)), K = ["g1", "g0", "g3", "g4"]; g.text("lf", x0 - 6, y + 8, ["chuyến", "flight"], { size: 13, c: "soft", a: "end" }); for (let i = 1; i <= n; i++) g.text("h" + i, X(i), y + 8, String(i), { size: 14, bold: true, c: st.r === i && !st.done ? "g2" : "soft" }); y += 22; B.forEach(([a, b, c], q) => { const cy = y + 13 + q * 28, on = q < st.b || !st.z; g.text("lb" + q, x0 - 6, cy, [`lượt ${q + 1}`, `no. ${q + 1}`], { size: 12.5, c: "soft", a: "end" }); g.box("b" + q, (X(a) + X(b)) / 2, cy, (b - a + 1) * u - 5, 22, { t: String(c), size: 13.5, bold: true, r: 7, c: K[q % 4], fill: on ? "tint" : "pane", on: st.cu === q }); }); y += B.length * 28 + 8; if (st.z) { const d = st.d || Array(n + 2).fill(0), cy = y + 15; g.text("ld", x0 - 6, cy, ["thay đổi", "change"], { size: 12.5, bold: true, c: "g1", a: "end" }); for (let i = 1; i <= C; i++) { const t = d[i] ? (d[i] > 0 ? "+" : "") + v(d[i]) : "0", hot = st.cu != null && (B[st.cu][0] === i || B[st.cu][1] + 1 === i); g.box("d" + i, X(i), cy, u - 5, 28, { t, size: fs(t), bold: !!d[i], r: 6, c: !d[i] ? "line" : d[i] > 0 ? "g2" : "red", fill: d[i] ? "tint" : "pane", on: hot || (st.r === i && !st.done), dash: i > n }); } const c2 = cy + 36; g.text("lr", x0 - 6, c2, ["số ghế", "seats"], { size: 12.5, bold: true, c: "g3", a: "end" }); for (let i = 1; i <= n; i++) { const sh = st.r != null && i <= st.r, t = sh ? as[i - 1] : ""; g.box("r" + i, X(i), c2, u - 5, 28, { t, size: fs(t || "0"), bold: true, r: 6, c: sh ? "g3" : "line", fill: sh ? "tint" : "pane", on: st.r === i && !st.done, dash: !sh }); } y = c2 + 22; } }
    if (st.done) ans([tx, txE]);
    g.text("floor", 0, y, "");
  },
};
