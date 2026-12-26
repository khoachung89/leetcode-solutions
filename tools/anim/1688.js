const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1688, Count of Matches in Tournament. Every match sends exactly one team home. All but the champion go home, so there are n − 1 matches. Viewers play, pause, step or scrub, switch language, change speed and try random 2 to 16 teams.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [14] },
    ex1: { name: ["Chỉ một đội", "A single team"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 16)];
  },
  code: [
    "# each match removes one team",
    "# n - 1 teams must be removed",
    "return n - 1",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = []; let t = n, sum = 0; while (t > 1) { const g0 = t >> 1; sum += g0; S.push({ t, g: g0, bye: t % 2, next: t - g0, sum }); t -= g0; } const answer = n - 1, toy = n <= 16; if (sum !== answer) throw new Error("differs from playing the rounds"); const half = n >> 1, bad = half !== answer;
    push(0, ["Giải đấu có bao nhiêu trận?", "How many matches are played?"], [`${num(n)} đội, thua là <b>bị loại</b>. Mỗi vòng đấu theo cặp; lẻ một đội thì đội đó <b>vào thẳng</b> vòng sau.`, `${numE(n)} team${es(n)}; a loser is <b>out</b>. Each round pairs teams up; an odd one <b>advances for free</b>.`], { r: 0 });
    push(0, [`${num(answer)} trận`, `${numE(answer)} match${answer === 1 ? "" : "es"}`], answer ? [`Đấu qua ${num(S.length)} vòng tới khi còn một đội.`, `Over ${numE(S.length)} round${es(S.length)}, until one team is left.`] : ["Một đội thì đã là vô địch, không cần đấu.", "One team is already the champion; nobody plays."], { r: S.length, all: true });
    push(1, ["Chia đôi số đội là xong?", "Just halve the number of teams?"], bad ? [`${num(n)} : 2 cho <b>${num(half)}</b> trận, nhưng đó chỉ là <b>vòng đầu</b>. Đội thắng còn phải đấu tiếp.`, `${numE(n)} ÷ 2 gives <b>${numE(half)}</b>, but that is only the <b>first round</b>. The winners play on.`] : ["Ở đây tình cờ đúng, nhưng đó chỉ là <b>vòng đầu</b>. Nhiều đội hơn thì còn các vòng sau.", "It happens to work here, but that is only the <b>first round</b>. More teams mean more rounds."], { r: bad ? 1 : S.length, red: bad });
    push(1, ["Mỗi trận loại đúng một đội", "Each match removes exactly one team"], [`Thay vì đếm trận, <b>đếm đội bị loại</b>. Cuối cùng chỉ còn một đội, nên có <b>${num(n)} − 1</b> đội bị loại.`, `Instead of matches, <b>count the losers</b>. One team remains, so <b>${numE(n)} − 1</b> teams are removed.`], { r: 0 });
    if (toy) { S.forEach((e, q) => push(2, [`Vòng ${num(q + 1)}: ${num(e.t)} đội, ${num(e.g)} trận`, `Round ${numE(q + 1)}: ${numE(e.t)} teams, ${numE(e.g)} match${e.g === 1 ? "" : "es"}`], [`Loại ${num(e.g)} đội${e.bye ? ", một đội vào thẳng" : ""}, còn ${num(e.next)}. Tổng cộng <b>${num(e.sum)}</b> trận.`, `${numE(e.g)} out${e.bye ? ", one advances for free" : ""}, ${numE(e.next)} left. Total: <b>${numE(e.sum)}</b>.`], { r: q + 1, now: q, lines: [0] })); push(2, [`${num(n)} − 1 = ${num(answer)}`, `${numE(n)} − 1 = ${numE(answer)}`], [answer ? "Khớp với tổng các vòng, mà khỏi phải mô phỏng." : "Không có ai để loại.", answer ? "It matches the round-by-round total, with no simulation." : "There is nobody to remove."], { r: S.length, all: true, lines: [1, 2] }); }
    else push(2, [`${num(n)} − 1 = ${num(answer)}`, `${numE(n)} − 1 = ${numE(answer)}`], ["Khỏi phải mô phỏng.", "No simulation needed."], { r: 0, lines: [0, 1, 2] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Một phép trừ: <b>O(1)</b>. Mô phỏng từng vòng là O(log n).", "One subtraction: <b>O(1)</b>. Playing the rounds is O(log n)."], ["Khó đếm trực tiếp? Tìm thứ khác <b>khớp một–một</b> với nó. Ở đây: mỗi trận ↔ một đội bị loại.", "Hard to count directly? Find something that <b>matches it one to one</b>. Here: each match ↔ one team removed."], { r: S.length, all: true });
    return { answer, steps, n, S, toy };
  },

  draw(st, g, { n, S, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(nhiều đội quá, không vẽ)", "(too many teams to draw)"]); else {
      const c = Math.min(42, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, h = 50, d = Math.min(28, c - 4); let alive = Array.from({ length: n }, (_, i) => i);
      for (let q = 0; q <= S.length; q++) { const Y = y + 18 + q * h, on = q <= st.r; if (!on) break; const nxt = [];
        alive.forEach((t, k) => { const pair = q < S.length && k + 1 < alive.length + (alive.length % 2 ? 0 : 1) && !(alive.length % 2 && k === alive.length - 1), lose = pair && k % 2 === 1, dec = q < st.r; if (!lose) nxt.push(t);
          g.box("t" + q + "-" + t, X(t), Y, d, d, { t: t + 1, size: Math.min(14.5, d * .55), bold: true, r: d / 2, ...look(q === S.length ? "g2#" : !dec ? "g0" : lose ? (q === st.now || st.red ? "red#" : "red") : q === st.now ? "g1" : "g0") });
          if (dec && !lose) g.line("d" + q + "-" + t, X(t), Y + d / 2 + 1, X(t), Y + h - d / 2 - 1, { c: "soft", w: 1.8, layer: 0 }); if (dec && lose) g.line("m" + q + "-" + t, X(alive[k - 1]) + d / 2, Y, X(t) - d / 2, Y, { c: "red", w: 2.4, layer: 0 }); });
        alive = nxt; }
      y += (S.length + 1) * h - 8; if (st.r) note("k", ["đỏ: thua, bị loại", "red: lost and out"], { size: 13 });
    }
    if (st.done) ans([`${answer} trận`, `${answer} match${answer === 1 ? "" : "es"}`]);
    g.text("floor", 0, y, "");
  },
};
