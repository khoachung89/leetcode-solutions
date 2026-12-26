const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1694, Reformat Phone Number. Cut blocks of three only while more than four digits remain. Then 2, 3 or 4 are left, and 4 splits into 2 and 2. Viewers play, pause, step or scrub, switch language, change speed and try random 4 to 11 digits with spaces and dashes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1-23 45-67"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["123 4-5678"] },
    ex1: { name: ["Chỉ hai chữ số", "Only two digits"], input: ["1 2"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 11); let t = ""; for (let i = 0; i < n; i++) t += r(0, 9) + (i < n - 1 && t.length < 13 && !r(0, 3) ? [" ", "-"][r(0, 1)] : ""); return [t];
  },
  code: [
    "d = [ch for ch in number if ch.isdigit()]",
    "i, n = 0, len(d)",
    "while n - i > 4:",
    "    blocks.append(d[i:i+3]); i += 3",
    "if n - i == 4:",
    "    blocks += [d[i:i+2], d[i+2:]]",
    "else:",
    "    blocks.append(d[i:])",
    "return \"-\".join(blocks)",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...s].map((c, i) => (/\d/.test(c) ? i : -1)).filter((i) => i >= 0), d = D.map((i) => s[i]), n = d.length, B = [], S = []; let i = 0; while (n - i > 4) { B.push([i, 3]); i += 3; S.push({ b: B.length, left: n - i, t: 3 }); } const rest = n - i; if (rest === 4) B.push([i, 2], [i + 2, 2]); else B.push([i, rest]); S.push({ b: B.length, left: 0, t: rest === 4 ? 4 : 0, rest });
    const J = (L) => L.map(([a, l]) => d.slice(a, a + l).join("")), answer = J(B).join("-"), toy = n <= 13; { let t = d.join("").replace(/(\d{3})(?=\d)/g, "$1-").replace(/(\d)-(\d)$/, "-$1$2"); if (t !== answer) throw new Error("differs from fixing the tail: " + t); } const wr = J(Array.from({ length: Math.ceil(n / 3) }, (_, q) => [q * 3, Math.min(3, n - q * 3)])), bad = n % 3 === 1, sh = (t) => (t.length > 22 ? t.slice(0, 21) + "…" : t);
    push(0, ["Viết lại số điện thoại", "Reformat the phone number"], ["Bỏ dấu cách và gạch ngang, chia thành nhóm <b>3 chữ số</b>. Cuối cùng được dùng nhóm 2, nhưng <b>không được có nhóm 1</b>.", "Drop spaces and dashes, then group the digits in <b>threes</b>. The end may use pairs, but <b>never a single digit</b>."], {});
    push(0, [`Kết quả: ${sh(answer)}`, `The result: ${sh(answer)}`], [`${num(n)} chữ số thành ${num(B.length)} nhóm.`, `${numE(n)} digits in ${numE(B.length)} group${es(B.length)}.`], { clean: true, B, all: true });
    push(1, ["Cứ cắt ba chữ số tới hết?", "Cut threes all the way?"], bad ? [`Ra <b>${sh(wr.join("-"))}</b>: nhóm cuối chỉ có <b>một chữ số</b>, không được phép.`, `That gives <b>${sh(wr.join("-"))}</b>: the last group has <b>one digit</b>, which is not allowed.`] : [`Ở đây không sao, nhưng với ${num(n + (3 - (n % 3)) % 3 + 1)} chữ số thì nhóm cuối chỉ còn <b>một chữ số</b>.`, `It does no harm here, but with ${numE(n + (3 - (n % 3)) % 3 + 1)} digits the last group would hold just <b>one digit</b>.`], bad ? { clean: true, B: wr.map((w, q) => [q * 3, w.length]), badB: wr.length - 1 } : { clean: true });
    push(1, ["Chỉ cắt ba khi còn hơn bốn", "Cut three only while more than four remain"], ["Khi dừng thì còn <b>2, 3 hoặc 4</b> chữ số. Còn 4 thì tách <b>2 + 2</b>, còn lại để nguyên một nhóm.", "When we stop, <b>2, 3 or 4</b> digits remain. Split 4 as <b>2 + 2</b>; otherwise keep one group."], { clean: true });
    if (toy) { push(2, ["Lọc lấy chữ số", "Keep only the digits"], [`Còn ${num(n)} chữ số.`, `${numE(n)} digits remain.`], { clean: true, lines: [0, 1] });
      S.forEach((e) => push(2, e.t === 3 ? [`Còn ${num(e.left + 3)}, hơn 4: cắt 3`, `${numE(e.left + 3)} remain, over 4: cut 3`] : e.t === 4 ? ["Còn 4: tách 2 + 2", "4 remain: split 2 + 2"] : [`Còn ${num(e.rest)}: một nhóm cuối`, `${numE(e.rest)} remain: one last group`], e.t === 3 ? [`Nhóm “${J([B[e.b - 1]])[0]}”, còn lại ${num(e.left)}.`, `Group “${J([B[e.b - 1]])[0]}”, ${numE(e.left)} left.`] : e.t === 4 ? ["Cắt 3 lúc này sẽ để lại một chữ số lẻ loi.", "Cutting 3 now would leave a single digit."] : ["Nhóm 2 hoặc 3 đều hợp lệ.", "A group of 2 or 3 is fine."], { clean: true, B: B.slice(0, e.b), now: e.t === 4 ? [e.b - 2, e.b - 1] : [e.b - 1], lines: e.t === 3 ? [2, 3] : e.t === 4 ? [2, 4, 5] : [2, 4, 6, 7] })); }
    else push(2, ["Cắt nhóm rồi xử lý đuôi", "Cut groups, then the tail"], [`${num(n)} chữ số.`, `${numE(n)} digits.`], { lines: [2, 3, 4, 5, 6, 7] });
    end([`<b>${sh(answer)}</b>.`, `<b>${sh(answer)}</b>.`], ["Đọc mỗi ký tự một lần: <b>O(n)</b>.", "Each character is read once: <b>O(n)</b>."], ["Phần đuôi đặc biệt? Đổi <b>điều kiện dừng</b> để đuôi chỉ còn vài trường hợp, thay vì cắt xong rồi sửa ngược.", "A special tail? Change the <b>stopping condition</b> so only a few cases remain, instead of patching afterwards."], { clean: true, B, all: true });
    return { answer, steps, s, D, d, n, toy };
  },

  draw(st, g, { s, D, d, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(số dài, không vẽ)", "(number too long to draw)"]); else {
      const N = s.length, c = Math.min(34, (W - 8) / N), X = (i) => W / 2 + (i - (N - 1) / 2) * c, sz = Math.min(18, c * .62), Y0 = y + 20;
      [...s].forEach((ch, i) => { const dig = /\d/.test(ch); g.box("s" + i, X(i), Y0, c - 4, 34, { t: ch === " " ? "·" : ch, size: sz, bold: true, r: 5, layer: 0, ...look(dig ? (st.clean ? "line" : "g0") : st.clean ? "red-" : "red") }); }); y += 46;
      if (st.clean) { const B = st.B || [], G = B.length, u = Math.min(34, (W - 8) / (n + Math.max(0, G - 1) * .6 + .6)); const bi = (k) => B.findIndex(([a, l]) => k >= a && k < a + l), pos = d.map((_, k) => { const b = bi(k); return k + (b < 0 ? G : b) * .6; }), tot = pos[n - 1] + 1, PX = (k) => W / 2 + (pos[k] + .5 - tot / 2) * u, Y1 = y + 24;
        d.forEach((v, k) => { const b = bi(k); g.box("d" + k, PX(k), Y1, u - 4, 38, { t: v, size: Math.min(18, u * .62), bold: true, r: 5, ...look(b < 0 ? "g0" : b === st.badB ? "red#" : st.now && st.now.includes(b) ? "g1#" : st.all ? "g2" : ["g3", "g4"][b % 2]) }); });
        for (let b = 1; b < G; b++) g.line("h" + b, PX(B[b][0]) - u * .5 - u * .42, Y1, PX(B[b][0]) - u * .5 - u * .14, Y1, { c: "ink", w: 2.4 }); y += 54; } else y += 54;
      note("k", ["dấu · là một dấu cách", "a dot · is one space"], { size: 13 });
    }
    if (st.done) ans(answer.length <= 20 ? answer : answer.length + " …");
    g.text("floor", 0, y, "");
  },
};
