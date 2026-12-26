const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3210, Find the Encrypted String. Taking the character k places further on, wrapping around, is a left rotation of the string by k. Reduce k by the length, cut the string at k and put the back part first. Viewers play, pause, step or scrub, switch language, change speed and try random words of 3 to 8 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["planet", 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["dart", 3] },
    ex1: { name: ["Quay đủ vòng", "A full turn"], input: ["abcde", 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const w = ["cat", "moon", "river", "planet", "dragon", "window", "picture", "sunlight"]; return [w[r(0, 7)], r(1, 20)];
  },
  code: [
    "n = len(s)",
    "k %= n",
    "return s[k:] + s[:k]",
  ],

  record([s, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, k = K % n, answer = s.slice(k) + s.slice(0, k); let plain = ""; for (let i = 0; i < n; i++) { let p = i; for (let q = 0; q < K; q++) p = p + 1 === n ? 0 : p + 1; plain += s[p]; }
    if (answer !== plain) throw new Error("differs from walking k steps");
    const sh = n <= 12, z = n - 1, S = (x) => [`${num(x)} bước`, `${numE(x)} step${es(x)}`], R = s.slice(n - k) + s.slice(0, n - k);
    push(0, [`Thay mỗi chữ bằng chữ cách nó ${num(K)} bước`, `Replace each letter by the one ${S(K)[1]} on`], ["Đếm về <b>bên phải</b>, hết chuỗi thì quay lại đầu.", "Count to the <b>right</b>, and go back to the start after the end."], { m: 0 });
    push(0, [`"${s}" thành "${answer}"`, `"${s}" becomes "${answer}"`], [`Vị trí 0 nhận chữ <b>${answer[0]}</b>, chữ gặp được sau ${num(K)} bước.`, `Place 0 receives <b>${answer[0]}</b>, the letter reached after ${S(K)[1]}.`], { m: 9, src: 0 });
    push(1, ["Đi từng bước cho từng chữ?", "Walk every step for every letter?"], [`${n} chữ, mỗi chữ ${num(K)} bước: <b>${num(n * K)}</b> bước. Mà k có thể tới 10.000.${K >= n ? ` Lấy thẳng s[0 + ${num(K)}] thì <b>vượt ra ngoài</b> chuỗi.` : ""}`, `${n} letter${es(n)}, ${S(K)[1]} each: <b>${numE(n * K)}</b> steps. And k can reach 10,000.${K >= n ? ` Reading s[0 + ${numE(K)}] directly <b>falls outside</b> the string.` : ""}`], { m: 0 });
    push(1, ["Cả chuỗi cùng quay một lượt", "The whole string turns together"], [`Chữ nào cũng dời <b>cùng một khoảng</b>, nên đây là phép <b>quay trái</b>.${R !== answer ? ` Quay nhầm sang phải sẽ ra "${R}".` : ""}`, `Every letter shifts by the <b>same distance</b>, so this is a <b>left rotation</b>.${R !== answer ? ` Turning right by mistake gives "${R}".` : ""}`], { m: 0 });
    push(2, [`${num(K)} chia ${n} dư ${k}`, `${numE(K)} mod ${n} is ${k}`], [K >= n ? `Quay đủ ${n} bước là về chỗ cũ, nên quay ${num(K)} bước cũng như quay <b>${k}</b> bước.` : `k nhỏ hơn độ dài ${n} nên giữ nguyên <b>${k}</b>.`, K >= n ? `Turning ${n} step${es(n)} comes back to the start, so ${S(K)[1]} equal${K === 1 ? "s" : ""} <b>${k}</b>.` : `k is below the length ${n}, so it stays <b>${k}</b>.`], { m: 1, lines: [0, 1] });
    if (k) {
      push(2, [`Cắt trước vị trí ${k}`, `Cut before place ${k}`], [`Phần đầu "<b>${s.slice(0, k)}</b>", phần sau "<b>${s.slice(k)}</b>".`, `The front is "<b>${s.slice(0, k)}</b>", the back is "<b>${s.slice(k)}</b>".`], { m: 2, lines: [2] });
      push(2, ["Phần sau lên đầu", "The back goes first"], [`"${s.slice(k)}" chiếm các vị trí từ 0 tới ${n - k - 1}.`, `"${s.slice(k)}" takes ${n - k === 1 ? "place 0" : `places 0 to ${n - k - 1}`}.`], { m: 3, lines: [2] });
      push(2, ["Phần đầu xuống cuối", "The front goes last"], [`"${s.slice(0, k)}" nối vào sau.`, `"${s.slice(0, k)}" is joined on behind.`], { m: 4, lines: [2] });
      push(2, [`Thử lại vị trí ${z}`, `Check place ${z}`], [`${z} + ${k} = ${z + k}, trừ ${n} còn ${z + k - n}: đúng là chữ <b>${s[z + k - n]}</b>.`, `${z} + ${k} = ${z + k}, minus ${n} is ${z + k - n}: the letter is <b>${s[z + k - n]}</b>, as it should be.`], { m: 4, src: z, lines: [2] });
    } else push(2, ["Không cần quay", "No turning needed"], ["Phần đầu rỗng, phần sau là cả chuỗi: kết quả <b>giữ nguyên</b>.", "The front is empty and the back is everything: the result is <b>unchanged</b>."], { m: 4, lines: [2] });
    end([`Chuỗi mã hóa: <b>${answer}</b>.`, `The encrypted string: <b>${answer}</b>.`], ["Một phép chia lấy dư và một lần cắt nối: <b>O(n)</b>, dù k lớn cỡ nào.", "One remainder and one cut and join: <b>O(n)</b>, however large k is."], ["Mọi phần tử dời vòng tròn cùng một khoảng? Đó là <b>phép quay</b>: rút k theo độ dài, rồi cắt nối.", "Does everything shift around a circle by the same distance? It is a <b>rotation</b>: reduce k by the length, then cut and join."], { m: 9 });
    return { answer, steps, s, k, n, sh, K };
  },

  draw(st, g, { s, k, n, sh, K, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sh) note("b", ["(chuỗi dài)", "(long string)"]); else {
    const p = Math.min(54, (W - 12) / n), q = p - 6, X = (i) => W / 2 + (i - (n - 1) / 2) * p, y1 = 26 + q / 2, y2 = y1 + q + 74, cut = st.m >= 2, lk = (i) => look(cut ? (i < k ? "g3" : "g0") : "g0");
    g.text("h1", 6, 11, g.t(["chuỗi gốc", "original"]) + " · k = " + (st.m >= 1 && st.m < 9 && K !== k ? K + " → " + k : K), { a: "start", size: 13.5, bold: true, c: "soft" });
    for (let i = 0; i < n; i++) { g.box("a" + i, X(i), y1, q, q, { t: s[i], size: Math.min(24, q * .55), bold: true, r: 7, ...lk(i) }); g.text("i" + i, X(i), y1 + q / 2 + 11, i, { size: 12.5 }); }
    if (st.m === 2) g.line("cut", X(k) - p / 2, y1 - q / 2 - 4, X(k) - p / 2, y1 + q / 2 + 4, { c: "g1", w: 4, layer: 2 });
    if (st.m >= 3) for (let i = 0; i < n; i++) { if (st.m === 3 && i < k) continue; const t = (i - k + n) % n; g.box("r" + i, X(t), y2, q, q, { t: s[i], size: Math.min(24, q * .55), bold: true, r: 7, from: [X(i), y1], ...lk(i) }); g.text("j" + t, X(t), y2 + q / 2 + 11, t, { size: 12.5 }); }
    if (st.src >= 0) { const f = (st.src + k) % n; g.line("ar", X(f), y1 + q / 2 + 25, X(st.src), y2 - q / 2 - 4, { c: "g1", w: 3, arrow: true }); }
    y = y2 + q / 2 + 24; }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
