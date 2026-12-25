const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3138, Minimum Length of Anagram Concatenation. The hidden word has a length that divides the whole length. Try the divisors from small to large, cut the word into blocks of that size and compare the letter counts of every block with the first. Viewers play, pause, step or scrub, switch language, change speed and try random words glued from shuffled copies.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcabacacaab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abba"] },
    ex1: { name: ["Đếm chia hết vẫn chưa đủ", "Divisible counts are not enough"], input: ["aabb"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const q = r(1, 4), t = arr(q, () => "abc"[r(0, 2)]), k = r(1, Math.floor(12 / q)), o = []; for (let i = 0; i < k; i++) { const u = [...t]; for (let j = q - 1; j > 0; j--) { const z = r(0, j); [u[j], u[z]] = [u[z], u[j]]; } o.push(...u); } return [o.join("")];
  },
  code: [
    ["với mỗi độ dài d từ 1 tới n:", "for each length d from 1 to n:"],
    ["    n không chia hết cho d:   bỏ qua", "    d does not divide n:   skip"],
    ["    cắt chuỗi thành các khối dài d", "    cut the word into blocks of length d"],
    ["    mọi khối có cùng bảng đếm chữ với khối đầu:   trả về d", "    every block has the same letter counts as the first:   return d"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 14, T = []; let answer = n; const cn = (a, b) => { const C = new Int32Array(26); for (let i = a; i < b; i++) C[s.charCodeAt(i) - 97]++; return C; }, so = (a, b) => [...s.slice(a, b)].sort().join(""); for (let d = 1; d <= n; d++) { if (n % d) continue; const F = cn(0, d); let bad = -1; for (let a = d; a < n && bad < 0; a += d) { const C = cn(a, a + d); if (C.some((v, i) => v !== F[i])) bad = a / d; } if (sm) T.push({ d, bad, B: Array.from({ length: n / d }, (_, q) => so(q * d, q * d + d)) }); if (bad < 0) { answer = d; break; } }
    const lt = sm ? T[T.length - 1] : null;
    push(0, ["Nối các bản xáo trộn của một chuỗi ẩn", "Shuffled copies of a hidden word"], ["Chuỗi này ghép từ nhiều <b>hoán vị</b> của cùng một chuỗi t. Tìm độ dài <b>ngắn nhất</b> của t.", "This word is made of <b>rearrangements</b> of one word t. Find the <b>shortest</b> length of t."], {});
    push(0, [`Ngắn nhất là ${num(answer)}`, `The shortest is ${numE(answer)}`], n === answer ? ["Phải lấy <b>cả chuỗi</b> làm một khối.", "The <b>whole word</b> must be one block."] : [`Chuỗi gồm ${num(n / answer)} khối cùng bộ chữ.`, `The word is ${numE(n / answer)} blocks with the same letters.`], { d: sm ? answer : null, ok: true });
    push(1, ["Chỉ cần số đếm chia hết?", "Is it enough that counts divide?"], ["Không. “aabb” có 2 chữ a, 2 chữ b, nhưng hai nửa là <b>aa</b> và <b>bb</b>.", "No. “aabb” has 2 of each letter, but its halves are <b>aa</b> and <b>bb</b>."], {});
    push(2, ["Độ dài phải là ước của n", "The length must divide n"], [`n = ${num(n)}. Thử các ước <b>từ nhỏ tới lớn</b>, dừng ở ước đầu tiên đúng.`, `n = ${numE(n)}. Try the divisors <b>from small to large</b>, stop at the first that works.`], { lines: [0, 1] });
    T.forEach((t) => push(2, t.bad < 0 ? [`d = ${t.d}: ${t.B.length > 1 ? "mọi khối khớp" : "cả chuỗi là một khối"}`, `d = ${t.d}: ${t.B.length > 1 ? "all blocks match" : "the whole word is one block"}`] : [`d = ${t.d}: khối ${t.bad + 1} không khớp`, `d = ${t.d}: block ${t.bad + 1} does not match`], t.bad < 0 ? [t.B.length > 1 ? "Xếp lại chữ, khối nào cũng <b>giống khối đầu</b>." : "Cách này <b>luôn đúng</b>.", t.B.length > 1 ? "With letters sorted, every block <b>equals the first</b>." : "This one <b>always works</b>."] : [`Khối đầu có <b>${t.B[0]}</b>, khối ${t.bad + 1} có <b>${t.B[t.bad]}</b>.`, `The first block has <b>${t.B[0]}</b>, block ${t.bad + 1} has <b>${t.B[t.bad]}</b>.`], { ...t, srt: true, ok: t.bad < 0, lines: [2, 3] })); if (!sm) push(2, ["Thử từng ước", "Try each divisor"], ["So bảng đếm của mọi khối với khối đầu.", "Compare every block's counts with the first."], { lines: [0, 1, 2, 3] });
    end([`Độ dài ngắn nhất là <b>${num(answer)}</b>.`, `The shortest length is <b>${numE(answer)}</b>.`], ["Mỗi ước đọc chuỗi một lần: <b>O(n × số ước)</b>.", "Each divisor reads the word once: <b>O(n × divisors)</b>."], ["Hoán vị của nhau nghĩa là <b>cùng bảng đếm chữ</b>. Độ dài khối phải chia hết n.", "Rearrangements mean <b>equal letter counts</b>. The block length must divide n."], { ...(lt || {}), srt: true, ok: true, lines: [3] });
    return { answer, steps, s, n, sm };
  },

  draw(st, g, { s, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { const co = ["g0", "g1", "g3", "g4"], d = st.d, bl = (i) => Math.floor(i / d), k = (b) => (st.ok ? "g2" : b === 0 ? "g0!" : b === st.bad ? "red!" : b > st.bad ? "-" : "g0"), u = Math.min(40, (W - 6) / n), gp = d ? Math.min(6, (W - 4 - n * (u - 2)) / Math.max(1, n / d)) : 0, w = d ? u - 2 - (gp < 3 ? 2 : 0) : u, gg = d ? Math.max(4, gp) : 0, tot = n * w + (d ? (n / d - 1) * gg : 0), X = (i) => W / 2 - tot / 2 + (i + 0.5) * w + (d ? bl(i) * gg : 0), row = (key, t, yy) => { for (let i = 0; i < n; i++) g.box(key + i, X(i), yy, w - 2, 32, { t: t[i], size: 16, bold: true, r: 5, ...look(d ? k(bl(i)) : "") }); }; row("s", s, y + 16); y += 38; if (st.srt && d) { note("sn", ["xếp lại chữ trong từng khối:", "letters sorted inside each block:"], { size: 13 }); row("t", st.B.join(""), y + 16); y += 40; } }
    if (st.done) ans([`dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
