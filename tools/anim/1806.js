const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1806, Minimum Number of Operations to Reinitialize a Permutation. Every shuffle doubles a position modulo n − 1. So all numbers are home again exactly when the number at position 1 comes back, and it is enough to follow that one. Viewers play, pause, step or scrub, switch language, change speed and try random even sizes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [6] },
    ex1: { name: ["Mảng ngắn nhất", "The shortest array"], input: [2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [2 * r(1, 60)];
  },
  code: [
    ["chỗ = 1,     bước = 0", "place = 1,     steps = 0"],
    ["lặp lại:", "repeat:"],
    ["    chỗ < n / 2:     chỗ = 2 × chỗ", "    place < n / 2:     place = 2 × place"],
    ["    ngược lại:     chỗ = 2 × (chỗ − n / 2) + 1", "    otherwise:     place = 2 × (place − n / 2) + 1"],
    ["    bước + 1,     dừng khi chỗ = 1", "    steps + 1,     stop when place = 1"],
    ["trả về bước", "return steps"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const h = n / 2; let p = 1, answer = 0; const Q = [1]; do { p = p < h ? 2 * p : 2 * (p - h) + 1; answer++; Q.push(p); } while (p !== 1); const sm = n <= 10 && answer <= 6, R = [Array.from({ length: n }, (_, i) => i)]; if (sm) for (let s = 0; s < answer; s++) { const a = R[s]; R.push(a.map((_, i) => (i % 2 ? a[h + (i - 1) / 2] : a[i / 2]))); }
    push(0, ["Xào bài bao nhiêu lần thì về như cũ?", "How many shuffles restore the order?"], ["Mỗi lần: chỗ <b>chẵn</b> lấy lần lượt từ <b>nửa đầu</b>, chỗ <b>lẻ</b> lấy từ <b>nửa sau</b>. Cần ít nhất mấy lần để mảng trở lại ban đầu?", "Each time, <b>even</b> places take from the <b>first half</b> and <b>odd</b> places from the <b>second half</b>. How many until the array is back?"], { k: 1 });
    push(0, [`${num(answer)} lần`, `${numE(answer)} time${es(answer)}`], ["Hàng cuối giống hệt hàng đầu.", "The last row equals the first."], { k: answer });
    push(1, ["Xào cả mảng rồi so lại?", "Shuffle it all and compare?"], [`Mỗi lần đụng tới cả ${num(n)} số: <b>O(n) một lần xào</b>, tổng cộng O(n²). Có cần theo dõi hết không?`, `Each round touches all ${numE(n)} numbers: <b>O(n) per shuffle</b>, O(n²) in all. Must we follow every one?`], { k: answer, bad: true });
    push(2, ["Mỗi chỗ p chuyển tới 2p mod (n − 1)", "Place p moves to 2p mod (n − 1)"], n > 2 ? [`Nửa đầu: p tới <b>2p</b>. Nửa sau: tới <b>2p − (n − 1)</b>. Sau k lần, số ở chỗ p tới p · 2^k. Nên khi <b>số ở chỗ 1 về nhà thì mọi số cũng về</b>.`, `First half: p goes to <b>2p</b>. Second half: to <b>2p − (n − 1)</b>. After k rounds it is at p · 2^k. So once <b>the number at place 1 is home, all are</b>.`] : ["Mảng chỉ có hai số: xào xong vẫn y nguyên.", "With two numbers a shuffle changes nothing."], { k: 1, half: true, lines: [2, 3] });
    if (sm) for (let s = 1; s <= answer; s++) push(2, [`Lần ${s}: số 1 từ chỗ ${Q[s - 1]} tới ${Q[s]}`, `Round ${s}: from place ${Q[s - 1]} to ${Q[s]}`], [Q[s - 1] < h ? `Đang ở nửa đầu: 2 × ${Q[s - 1]} = <b>${Q[s]}</b>.${s === answer ? " Đã về chỗ 1." : ""}` : `Đang ở nửa sau: 2 × (${Q[s - 1]} − ${h}) + 1 = <b>${Q[s]}</b>.${s === answer ? " Đã về chỗ 1." : ""}`, Q[s - 1] < h ? `In the first half: 2 × ${Q[s - 1]} = <b>${Q[s]}</b>.${s === answer ? " Back at place 1." : ""}` : `In the second half: 2 × (${Q[s - 1]} − ${h}) + 1 = <b>${Q[s]}</b>.${s === answer ? " Back at place 1." : ""}`], { k: s, one: true, lines: [Q[s - 1] < h ? 2 : 3, 4] }); else push(2, ["Theo dấu số 1", "Follow the number 1"], [`Đường đi: ${Q.slice(0, 8).join(", ")}${Q.length > 8 ? ", …, 1" : ""}.`, `Its path: ${Q.slice(0, 8).join(", ")}${Q.length > 8 ? ", …, 1" : ""}.`], { one: true, lines: [0, 1, 2, 3, 4] });
    end([`Cần <b>${num(answer)}</b> lần.`, `It takes <b>${numE(answer)}</b> round${es(answer)}.`], ["Chỉ theo một số, đường đi không dài quá n: <b>O(n)</b>, nhớ <b>O(1)</b>.", "Follow one number along at most n places: <b>O(n)</b>, memory <b>O(1)</b>."], ["Lặp một phép xáo cố định? Nhìn <b>từng phần tử đi vòng</b>, đừng nhìn cả mảng.", "Repeating one fixed shuffle? Watch <b>one element go round</b>, not the whole array."], { k: answer, one: true, lines: [5] });
    return { answer, steps, n, h, Q: sm ? Q : [], R: sm ? R : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, h, Q, R, sm, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const sw = 30, u = Math.min(40, (W - sw - 12) / n), rh = answer <= 4 ? 46 : 36, bh = answer <= 4 ? 30 : 25, X = (i) => sw + (W - sw) / 2 + (i - (n - 1) / 2) * u, Y = (s) => y0 + (s + 0.5) * rh, y0 = y + 16; for (let i = 0; i < n; i++) g.text("p" + i, X(i), y0 - 8, String(i), { size: 12, c: "soft" }); for (let s = 0; s <= answer; s++) { const seen = s <= st.k; g.text("s" + s, X(0) - u / 2 - 14, Y(s), String(s), { size: 13, c: seen ? "ink" : "soft", bold: s === st.k }); R[s].forEach((v, i) => { const mine = v === 1 && st.one, c = st.bad ? "red" : mine ? "g1" : v < h ? "g0" : "g3"; g.box(`c${s}_${i}`, X(i), Y(s), u - 4, bh, { t: seen ? String(v) : "", size: 15, bold: true, r: 5, c: seen ? (st.one && !mine ? "line" : c) : "line", fill: seen ? (st.one && !mine ? "pane" : mine ? "solid" : "tint") : "pane", dash: !seen }); if (s && s <= st.k && !st.one && !st.bad && (s === st.k)) g.line(`l${s}_${i}`, X(R[s - 1].indexOf(v)), Y(s - 1) + bh / 2, X(i), Y(s) - bh / 2, { c, w: 1.8 }); }); if (s && s <= st.k && st.one) g.line("o" + s, X(Q[s - 1]), Y(s - 1) + bh / 2, X(Q[s]), Y(s) - bh / 2, { c: "g1", w: 3 }); } y = y0 + (answer + 1) * rh + 6; }
    if (st.done) ans([`${out} lần`, `${outE}`]);
    g.text("floor", 0, y, "");
  },
};
