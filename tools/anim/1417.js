const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1417, Reformat The String. Only the kind of each character matters. Split into letters and digits, and let the larger group start. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 3 to 9 characters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ab123"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["a0b1c2"] },
    ex1: { name: ["Lệch quá nhiều", "Too uneven"], input: ["abcd1"] },
  },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 9), a = Math.floor(n / 2) + (r(0, 5) ? r(0, n % 2) : 2), k = Math.min(n, a), S = arr(n, (_, i) => 0).map((_, i) => (i < k ? "abcdefghijk"[r(0, 10)] : String(r(0, 9)))); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [S[i], S[j]] = [S[j], S[i]]; } return [S.join("")];
  },
  code: [
    "letters = [c for c in s if c.isalpha()]",
    "digits = [c for c in s if c.isdigit()]",
    "if abs(len(letters) - len(digits)) > 1: return \"\"",
    "big, small = the larger group, the other",
    "take one from big, one from small, big, …",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, isL = (c) => c >= "a", L = [], D = []; [...s].forEach((c, i) => (isL(c) ? L : D).push(i));
    const ok = Math.abs(L.length - D.length) <= 1, [B, C] = L.length >= D.length ? [L, D] : [D, L], O = []; if (ok) B.forEach((b, i) => { O.push(b); if (i < C.length) O.push(C[i]); });
    const answer = O.map((i) => s[i]).join(""), toy = n <= 12, mix = (a, b) => { const o = []; for (let i = 0; i < Math.max(a.length, b.length); i++) { if (i < a.length) o.push(a[i]); if (i < b.length) o.push(b[i]); } return o; };
    if (ok) { if ([...answer].sort().join("") !== [...s].sort().join("")) throw new Error("letters were lost"); for (let i = 1; i < n; i++) if (isL(answer[i]) === isL(answer[i - 1])) throw new Error("two of a kind side by side"); }
    else if (n <= 9 && (() => { const k = (first) => Math.ceil(n / 2) === (first ? L : D).length; return k(true) || k(false); })()) throw new Error("an arrangement exists");
    const nl = L.length, nd = D.length, naive = mix(L, D), clash = naive.findIndex((x, i) => i && isL(s[x]) === isL(s[naive[i - 1]])), cut = (t) => (t.length > 20 ? t.slice(0, 18) + "…" : t), kind = (G) => (G === L ? ["chữ", "letter"] : ["số", "digit"]), src = [...s].map((_, i) => ["s", i]);
    const piles = (out) => { const P = []; L.forEach((x, i) => { P[x] = ["l", i]; }); D.forEach((x, i) => { P[x] = ["d", i]; }); out.forEach((x, i) => { P[x] = ["o", i]; }); return P; };
    push(0, ["Xếp xen kẽ chữ và số", "Alternate letters and digits"], ["Hai chữ không được đứng cạnh nhau, hai số cũng vậy. Xếp kiểu nào cũng được; không xếp nổi thì trả về <b>chuỗi rỗng</b>.", "No two letters may touch, and no two digits. Any arrangement will do; if there is none, return an <b>empty string</b>."], { P: src });
    push(0, ok ? [`Một cách: ${cut(answer)}`, `One way: ${cut(answer)}`] : ["Không xếp được", "It cannot be done"], ok ? [`${num(nl)} chữ và ${num(nd)} số thay phiên nhau.`, `${numE(nl)} letter${es(nl)} and ${numE(nd)} digit${es(nd)} take turns.`] : [`${num(nl)} chữ mà chỉ ${num(nd)} số: lệch quá nhiều.`, `${numE(nl)} letter${es(nl)} but ${numE(nd)} digit${es(nd)}: too uneven.`], { P: ok ? piles(O) : src, ok, flat: true });
    push(1, ["Cứ chữ trước, số sau?", "Always letter first, then digit?"], clash > 0 ? [`Ra ${cut(naive.map((i) => s[i]).join(""))}: “${s[naive[clash - 1]]}” và “${s[naive[clash]]}” <b>dính nhau</b>${ok ? ", dù vẫn có cách xếp đúng" : ""}.`, `It gives ${cut(naive.map((i) => s[i]).join(""))}: “${s[naive[clash - 1]]}” and “${s[naive[clash]]}” <b>touch</b>${ok ? ", though a right arrangement exists" : ""}.`] : ["Ở đây tình cờ đúng. Với ab123 thì hỏng: ra a1b23, “2” và “3” <b>dính nhau</b>.", "It happens to work here. With ab123 it fails: a1b23, where “2” and “3” <b>touch</b>."], clash > 0 ? { P: piles(naive), clash, flat: true } : { P: src });
    push(1, ["Nhóm đông hơn phải đi đầu", "The larger group must go first"], ["Thay phiên nhau thì hai nhóm <b>lệch tối đa 1</b>. Nếu lệch 1, nhóm đông hơn đứng ở cả hai đầu.", "When they take turns, the groups <b>differ by at most 1</b>. If they differ, the larger one stands at both ends."], { P: src });
    if (toy) {
      push(2, ["Tách thành hai nhóm", "Split into two groups"], [`${num(nl)} chữ, ${num(nd)} số.`, `${numE(nl)} letter${es(nl)}, ${numE(nd)} digit${es(nd)}.`], { P: piles([]), lines: [0, 1] });
      if (!ok) push(2, [`Lệch ${num(Math.abs(nl - nd))}: dừng`, `They differ by ${numE(Math.abs(nl - nd))}: stop`], ["Lệch từ 2 trở lên thì chắc chắn có hai ký tự cùng loại dính nhau.", "A difference of 2 or more always leaves two of a kind side by side."], { P: piles([]), bad: true, lines: [2] });
      else { push(2, nl === nd ? ["Bằng nhau: chữ đi trước", "Equal: letters go first"] : [`Nhóm ${kind(B)[0]} đông hơn: đi trước`, `More ${kind(B)[1]}s: they go first`], nl === nd ? ["Nhóm nào đi trước cũng được.", "Either group could start."] : ["Lệch đúng 1 nên xếp được.", "They differ by exactly 1, so it works."], { P: piles([]), first: B === L ? "l" : "d", lines: [2, 3] });
        O.forEach((x, i) => { const G = i % 2 ? C : B; push(2, [`Đặt “${s[x]}”`, `Place “${s[x]}”`], [`Tới lượt nhóm ${kind(G)[0]}.`, `It is the turn of the ${kind(G)[1]}s.`], { P: piles(O.slice(0, i + 1)), now: x, lines: [4] }); }); }
    }
    else push(2, ["Tách nhóm rồi xếp xen kẽ", "Split, then alternate"], [`${num(nl)} chữ, ${num(nd)} số.`, `${numE(nl)} letter${es(nl)}, ${numE(nd)} digit${es(nd)}.`], { P: src, lines: [0, 1, 2, 3, 4] });
    end(ok ? [`<b>${cut(answer)}</b>.`, `<b>${cut(answer)}</b>.`] : ["Chuỗi rỗng.", "An empty string."], ["Đi qua chuỗi hai lượt: <b>O(n)</b>.", "Two passes over the string: <b>O(n)</b>."], ["Không cho hai món <b>cùng loại đứng cạnh nhau</b>? So số lượng trước, nhóm đông nhất đi trước. Bài 767 là bản nhiều loại.", "No two <b>of a kind side by side</b>? Compare the counts first, and let the largest group lead. Problem 767 has many kinds."], { P: ok ? piles(O) : src, ok, flat: true });
    return { answer, steps, s, n, nl, nd, toy, ok };
  },

  draw(st, g, { s, n, nl, nd, toy, ok, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(chuỗi dài, không vẽ)", "(string too long to draw)"]); else {
      const c = Math.min(44, (W - 14) / n), h = 36, X = (i, m = n) => W / 2 + (i - (m - 1) / 2) * c, xl = 62, cp = Math.min(c, (W - xl - 10) / Math.max(nl, nd, 1)), top = y;
      const flat = st.flat || st.P.every((q) => q[0] === "s"), yo = flat ? top + 40 : top + 128;
      if (!flat) { g.text("ll", xl - 8, top + 24, ["chữ", "letters"], { size: 13, a: "end", c: st.first === "l" ? "g1" : undefined, bold: st.first === "l" }); g.text("dl", xl - 8, top + 68, ["số", "digits"], { size: 13, a: "end", c: st.first === "d" ? "g1" : undefined, bold: st.first === "d" }); if (!st.bad) for (let i = 0; i < n; i++) g.box("o" + i, X(i), yo, c - 4, h, { r: 6, layer: 0, ...look("line~") }); }
      st.P.forEach(([z, i], k) => { const x = z === "l" || z === "d" ? xl + (i + .5) * cp : X(i), yy = z === "l" ? top + 24 : z === "d" ? top + 68 : yo, L = s[k] >= "a", clash = st.clash && z === "o" && (i === st.clash || i === st.clash - 1); g.box("c" + k, x, yy, Math.min(c, cp) - 5, h - 2, { t: s[k], size: Math.min(18, c * .55), bold: true, r: 6, ...look(clash || st.bad ? "red#" : k === st.now ? "g1#" : L ? "g0" : "g4") }); });
      y = top + (st.done ? 72 : 154);
      note("k", ["xanh: chữ    ô liu: số", "blue: letters    olive: digits"], { size: 13 });
    }
    if (st.done) ans(ok ? answer : "“”");
    g.text("floor", 0, y, "");
  },
};
