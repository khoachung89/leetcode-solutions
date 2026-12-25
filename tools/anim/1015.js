const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1015, Smallest Integer Divisible by K. The number 111…1 grows far too long, but its remainder never does. Adding a digit 1 turns remainder r into (10r + 1) mod k: a hop on a ring of only k places. Viewers play, pause, step or scrub, switch language, change speed and try random small divisors.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3] },
    ex1: { name: ["Không bao giờ được", "Never possible"], input: [6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 13)];
  },
  code: [
    ["k chia hết cho 2 hoặc 5:     trả về −1", "k divisible by 2 or 5:     return −1"],
    ["dư = 0", "remainder = 0"],
    ["với độ dài = 1, 2, …, k:", "for length = 1, 2, …, k:"],
    ["    dư = (dư × 10 + 1) mod k          (viết thêm một số 1)", "    remainder = (remainder × 10 + 1) mod k          (one more digit 1)"],
    ["    dư = 0:     trả về độ dài", "    remainder = 0:     return the length"],
  ],

  record([k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const bad = k % 2 === 0 || k % 5 === 0, P = [], H = [0]; let q = 0, answer = -1; if (!bad) for (let l = 1; l <= k; l++) { q = (q * 10 + 1) % k; if (k <= 13) { P.push(q); H.push(q); } if (!q) { answer = l; break; } } else if (k <= 13) { const seen = new Set(); for (let l = 1; l <= k + 2; l++) { q = (q * 10 + 1) % k; P.push(q); H.push(q); if (seen.has(q)) break; seen.add(q); } } const sm = k <= 13, on = (l) => (l <= 12 ? "1".repeat(l) : `111…1 (${num(l)})`), oe = (l) => (l <= 12 ? "1".repeat(l) : `111…1 (${numE(l)})`), L = P.length;
    push(0, [`Số toàn chữ số 1 chia hết cho ${num(k)}`, `A number of only 1s divisible by ${numE(k)}`], ["Thử 1, 11, 111, 1111, … Số đầu tiên chia hết có <b>bao nhiêu chữ số</b>? Không có thì trả về −1.", "Take 1, 11, 111, 1111, … <b>How many digits</b> has the first one that divides evenly? If there is none, return −1."], { k: 0 });
    push(0, answer < 0 ? ["Không có số nào: −1", "There is none: −1"] : [`Cần ${num(answer)} chữ số`, `It takes ${numE(answer)} digit${es(answer)}`], answer < 0 ? [`Số tận cùng là 1 không chia hết cho ${k % 2 ? 5 : 2}.`, `A number ending in 1 is never divisible by ${k % 2 ? 5 : 2}.`] : answer <= 12 ? [`${"1".repeat(answer)} = ${num(k)} × ${num(String(BigInt("1".repeat(answer)) / BigInt(k)))}.`, `${"1".repeat(answer)} = ${numE(k)} × ${numE(String(BigInt("1".repeat(answer)) / BigInt(k)))}.`] : ["Dài thế này thì không thể giữ nguyên cả số.", "Far too long to keep the number itself."], { k: L });
    push(1, ["Tạo từng số rồi thử chia?", "Build each number and divide?"], ["Có khi cần tới <b>hàng chục nghìn chữ số</b>. Không kiểu số nguyên thường nào chứa nổi.", "It may take <b>tens of thousands of digits</b>. No ordinary integer type can hold that."], { k: 0 });
    push(2, ["Chỉ cần giữ số dư", "Keep only the remainder"], [`Viết thêm một số 1: x thành 10x + 1, nên số dư r thành <b>(10r + 1) mod ${num(k)}</b>. Chỉ có ${num(k)} số dư, nên sau tối đa ${num(k)} bước là biết hết.`, `Writing one more 1 turns x into 10x + 1, so remainder r becomes <b>(10r + 1) mod ${numE(k)}</b>. There are only ${numE(k)} remainders, so ${numE(k)} step${es(k)} tell all.`], { k: 0, lines: [1] });
    if (sm) for (let l = 1; l <= L; l++) { const p = H[l - 1], z = P[l - 1], rp = bad && l === L; push(2, [`${on(l)}: dư ${z}`, `${oe(l)}: remainder ${z}`], [`(10 × ${p} + 1) mod ${k} = <b>${z}</b>.${z === 0 ? " Chia hết, dừng lại." : rp ? " <b>Số dư này đã gặp</b>, từ đây chỉ đi vòng mãi, không bao giờ về 0." : ""}`, `(10 × ${p} + 1) mod ${k} = <b>${z}</b>.${z === 0 ? " It divides evenly, stop." : rp ? " <b>This remainder came before</b>, so from here it circles for ever and never hits 0." : ""}`], { k: l, lines: z === 0 ? [3, 4] : [2, 3] }); } else push(2, ["Nhảy từ số dư này sang số dư khác", "Hop from remainder to remainder"], [answer < 0 ? "Không bao giờ về 0." : `Về 0 sau ${num(answer)} bước.`, answer < 0 ? "It never reaches 0." : `It reaches 0 after ${numE(answer)} steps.`], { k: 0, lines: [2, 3, 4] });
    if (bad) push(2, ["Biết trước được luôn", "It can be told at once"], [`${num(k)} chia hết cho ${k % 2 ? 5 : 2}, mà số tận cùng là 1 thì không. Trả về −1 ngay từ đầu.`, `${numE(k)} is divisible by ${k % 2 ? 5 : 2}, but a number ending in 1 is not. Return −1 at the very start.`], { k: L, lines: [0] });
    end([answer < 0 ? "<b>−1</b>: không có số nào." : `Cần <b>${num(answer)}</b> chữ số.`, answer < 0 ? "<b>−1</b>: no such number." : `It takes <b>${numE(answer)}</b> digit${es(answer)}.`], ["Tối đa k bước, chỉ giữ một số: <b>O(k)</b>.", "At most k steps, keeping one number: <b>O(k)</b>."], ["Số quá lớn mà chỉ hỏi chia hết? <b>Chỉ giữ số dư</b>. Số dư có hạn nên sớm muộn cũng lặp.", "A huge number, but only divisibility matters? <b>Keep the remainder</b>. There are few of them, so they must repeat."], { k: L });
    return { answer, steps, kk: k, H, sm, answer };
  },

  draw(st, g, { kk, H, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều số dư để vẽ)", "(too many remainders to draw)"]); else { const l = st.k; note("nm", [l ? "1".repeat(Math.min(l, 14)) : "(chưa viết số 1 nào)", l ? "1".repeat(Math.min(l, 14)) : "(no digit 1 written yet)"], { size: 19, bold: true, c: l && H[l] === 0 ? "g2" : "g0" }); const n = kk, R = n < 2 ? 0 : Math.min(84, 34 + n * 7), cx = W / 2, cy = y + R + 22, P = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [cx + Math.cos(a) * R * 1.25, cy + Math.sin(a) * R]; }), D = n > 9 ? 27 : 31, seen = new Set(H.slice(0, l + 1)); for (let s = 1; s <= l; s++) { const a = P[H[s - 1]], b = P[H[s]], q = Math.hypot(b[0] - a[0], b[1] - a[1]); if (q < 1) continue; const e = D / 2 + 2, dx = (b[0] - a[0]) / q, dy = (b[1] - a[1]) / q; g.line("a" + s, a[0] + dx * e, a[1] + dy * e, b[0] - dx * (e + 2), b[1] - dy * (e + 2), { c: s === l && !st.done ? "g1" : "soft", w: s === l && !st.done ? 3 : 2, arrow: true, bend: 8 }); } P.forEach(([px, py], i) => { const cu = H[l] === i, z = i === 0; g.box("n" + i, px, py, D, D, { t: String(i), size: 14.5, bold: true, r: D / 2, c: z ? "g2" : cu ? "g1" : seen.has(i) ? "g0" : "line", fill: cu && (l || z) ? "solid" : z || seen.has(i) ? "tint" : "pane", on: cu }); }); y = cy + R + 26; if (!st.done) note("lg", ["mỗi vòng tròn là một số dư; đích là 0", "each circle is a remainder; the goal is 0"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(answer < 0 ? ["−1", "−1"] : [`${answer} chữ số`, `${answer} digit${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
