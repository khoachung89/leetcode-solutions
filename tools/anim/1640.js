const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1640, Check Array Formation Through Concatenation. All numbers differ, so at each place only one piece can start there. Look it up by its first number, compare, and jump over it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 7 numbers cut into pieces, some reordered.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 2, 9, 5], [[9, 5], [4], [7, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[49, 18, 16], [[16, 18, 49]]] },
    ex1: { name: ["Đầu đúng, đuôi sai", "Right start, wrong rest"], input: [[1, 2, 3], [[1, 3], [2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 7), a = []; while (a.length < n) { const v = r(1, 30); if (!a.includes(v)) a.push(v); } const p = []; for (let i = 0; i < n; ) { const k = Math.min(n - i, r(1, 3)); p.push(a.slice(i, i + k)); i += k; } if (!r(0, 2)) p[r(0, p.length - 1)].reverse(); for (let i = p.length - 1; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } return [a, p];
  },
  code: [
    "start = {p[0]: p for p in pieces}",
    "i = 0",
    "while i < len(arr):",
    "    p = start.get(arr[i])",
    "    if p is None or arr[i:i+len(p)] != p:",
    "        return False",
    "    i += len(p)",
    "return True",
  ],

  record([A, P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = P.length, S = [], H = new Map(P.map((p, k) => [p[0], k])), at = {}; let i = 0, answer = true; while (i < n) { const k = H.get(A[i]); if (k === undefined) { S.push({ i, k: -1 }); answer = false; break; } const d = P[k].findIndex((v, j) => A[i + j] !== v); if (d >= 0) { S.push({ i, k, d }); answer = false; break; } at[k] = i; S.push({ i, k, at: { ...at } }); i += P[k].length; }
    if (P.every((p) => { const s = A.indexOf(p[0]); return s >= 0 && p.every((v, j) => A[s + j] === v); }) !== answer) throw new Error("differs from checking each piece alone"); const toy = n <= 9 && m <= 6; let perms = 1; for (let k = 2; k <= Math.min(m, 9); k++) perms *= k;
    push(0, ["Ghép các mảnh thành mảng?", "Can the pieces build the array?"], ["Được xếp các <b>mảnh</b> theo thứ tự tùy ý, nhưng <b>không được đổi thứ tự</b> số trong mảnh. Mọi số đều khác nhau.", "The <b>pieces</b> may go in any order, but numbers <b>inside a piece must stay in order</b>. All numbers differ."], {});
    push(0, answer ? ["Ghép được", "Yes, they can"] : ["Không ghép được", "No, they cannot"], answer ? ["Mỗi mảnh có đúng một chỗ của nó.", "Each piece has exactly one place."] : ["Có mảnh không khớp với mảng.", "Some piece does not match the array."], answer ? { at: { ...at }, all: true } : {});
    push(1, ["Thử mọi cách xếp mảnh?", "Try every order of the pieces?"], m > 1 ? [`${num(m)} mảnh có <b>${num(perms)}</b> cách xếp. Với 10 mảnh là <b>3.628.800</b> cách.`, `${numE(m)} pieces have <b>${numE(perms)}</b> orders. With 10 pieces there are <b>3,628,800</b>.`] : ["Một mảnh thì chỉ có một cách, nhưng 10 mảnh đã có <b>3.628.800</b> cách.", "One piece has one order, but 10 pieces already have <b>3,628,800</b>."], { red: true });
    push(1, ["Mỗi chỗ chỉ có một mảnh hợp", "Only one piece fits each place"], [`Số đầu là ${num(A[0])}. Vì mọi số khác nhau, <b>nhiều nhất một</b> mảnh bắt đầu bằng số đó. Không phải thử gì cả.`, `The first number is ${numE(A[0])}. Since all numbers differ, <b>at most one</b> piece starts with it. No guessing.`], { first: true });
    if (toy) { push(2, ["Ghi số đầu của mỗi mảnh", "Note the first number of each piece"], ["Bảng tra: số đầu → mảnh.", "A lookup table: first number → piece."], { heads: true, lines: [0, 1] });
      S.forEach((e) => { const p = P[e.k]; if (e.k < 0) push(2, [`Không mảnh nào bắt đầu bằng ${num(A[e.i])}`, `No piece starts with ${numE(A[e.i])}`], ["Trả về sai.", "Return false."], { i: e.i, bad: [e.i], at: S.length > 1 ? S[S.length - 2].at : {}, lines: [2, 3, 4, 5] }); else if (e.d !== undefined) push(2, [`Mảnh [${p.map(num).join(", ")}] lệch`, `Piece [${p.map(numE).join(", ")}] fails`], [`Mảnh cần ${num(p[e.d])}, mảng lại có ${e.i + e.d < n ? num(A[e.i + e.d]) : "hết chỗ"}. Không còn mảnh nào khác để thử.`, `The piece needs ${numE(p[e.d])}, but the array has ${e.i + e.d < n ? numE(A[e.i + e.d]) : "ended"}. There is no other piece to try.`], { i: e.i, bad: [e.i + e.d], k: e.k, kd: e.d, at: S.length > 1 ? S[S.length - 2].at : {}, lines: [2, 3, 4, 5] }); else push(2, [`${num(A[e.i])} → mảnh [${p.map(num).join(", ")}]`, `${numE(A[e.i])} → piece [${p.map(numE).join(", ")}]`], [`Khớp cả mảnh, nhảy qua ${num(p.length)} ô.`, `The whole piece matches; jump ${numE(p.length)} cell${es(p.length)}.`], { i: e.i, k: e.k, at: e.at, lines: [2, 3, 6] }); }); }
    else push(2, ["Tra rồi so từng mảnh", "Look up and compare each piece"], [`${num(m)} mảnh.`, `${numE(m)} pieces.`], { lines: [0, 2, 3, 6] });
    end(answer ? ["<b>Đúng</b>.", "<b>True</b>."] : ["<b>Sai</b>.", "<b>False</b>."], ["Mỗi số so một lần: <b>O(n)</b> thời gian và bộ nhớ.", "Each number is compared once: <b>O(n)</b> time and memory."], ["Trước khi quay lui, hãy hỏi: ở đây có <b>mấy lựa chọn</b>? Nếu chỉ một thì đi thẳng, không cần thử.", "Before backtracking, ask <b>how many choices</b> there are here. If only one, walk straight on."], answer ? { at: { ...at }, all: true } : { at: S.length > 1 ? S[S.length - 2].at : {} });
    return { answer, steps, A, P, n, toy };
  },

  draw(st, g, { A, P, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
      const c = Math.min(46, (W - 10) / n, (W - 6) / (n + (P.length - 1) * .35)), X = (i) => W / 2 + (i - (n - 1) / 2) * c, K = ["g0", "g3", "g4", "g1"], sz = Math.min(18, c * .42);
      note("h", ["mảng đích", "target array"], { size: 13 }); const Y0 = y + 20;
      A.forEach((v, i) => g.box("a" + i, X(i), Y0, c - 6, 36, { t: v, size: sz, bold: true, r: 6, ...look(st.bad && st.bad.includes(i) ? "red#" : i === st.i || (st.first && !i) ? "g1#" : "line") })); y += 46;
      note("h2", ["ghép vào đây", "assembled here"], { size: 13 }); const Y1 = y + 20; A.forEach((v, i) => g.box("s" + i, X(i), Y1, c - 6, 36, { r: 6, layer: 0, ...look("line~") })); y += 46;
      if (!st.all) note("h3", ["các mảnh", "pieces"], { size: 13 }); const Y2 = y + 20, tot = n + (P.length - 1) * .35; let x = W / 2 - tot * c / 2;
      P.forEach((p, k) => { const s = st.at && st.at[k] !== undefined ? st.at[k] : -1; p.forEach((v, j) => { const bad = st.k === k && st.kd !== undefined, L = st.red ? "red" : bad ? (j === st.kd ? "red#" : "red") : st.all ? "g2" : st.k === k ? "g2#" : K[k % 4] + ((st.heads && !j) || (st.first && !j && v === A[0]) ? "#" : ""); g.box("p" + k + "-" + j, s >= 0 ? X(s + j) : x + (j + .5) * c, s >= 0 ? Y1 : Y2, c - 6, 36, { t: v, size: sz, bold: true, r: 6, ...look(L) }); }); x += (p.length + .35) * c; });
      if (!st.all) y += 46; else if (!st.done) y += 65;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
