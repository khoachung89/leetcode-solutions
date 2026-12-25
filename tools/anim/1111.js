const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1111, Maximum Nesting Depth of Two Valid Parentheses Strings. Every matched pair sits on one level. Give odd levels to one string and even levels to the other: each keeps whole pairs and gets only half of the depth. Viewers play, pause, step or scrub, switch language, change speed and try random balanced bracket strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["(()(()))()"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["(()())"] },
    ex1: { name: ["Lồng rất sâu", "Deep nesting"], input: ["(((())))"] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const f = (d) => { let o = ""; for (let q = r(1, 2); q--;) o += "(" + (d && r(0, 2) ? f(d - 1) : "") + ")"; return o; }; let s = f(r(0, 3)); while (s.length > 14) s = f(2); return [s];
  },
  code: [
    ["sâu = 0", "depth = 0"],
    ["gặp ( :     sâu + 1,     nhãn = sâu mod 2", "at ( :     depth + 1,     label = depth mod 2"],
    ["gặp ) :     nhãn = sâu mod 2,     rồi sâu − 1          (cùng nhãn với dấu ( của nó)", "at ) :     label = depth mod 2,     then depth − 1          (same label as its own ( )"],
    ["trả về các nhãn", "return the labels"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, V = [], answer = []; let d = 0, mx = 0; const T = []; [...s].forEach((c, i) => { if (c === "(") { d++; mx = Math.max(mx, d); V.push(d); answer.push(d % 2); T.push({ i, c, d, l: d % 2 }); } else { V.push(d); answer.push(d % 2); T.push({ i, c, d, l: d % 2 }); d--; } }); const dp = (x) => { let a = 0, b = 0; for (const c of x) { a += c === "(" ? 1 : -1; if (a < 0) throw new Error("bad"); b = Math.max(b, a); } if (a) throw new Error("bad"); return b; }, S1 = [...s].filter((_, i) => answer[i]).join(""), S0 = [...s].filter((_, i) => !answer[i]).join(""), d1 = dp(S1), d0 = dp(S0); if (Math.max(d1, d0) !== Math.ceil(mx / 2)) throw new Error("depth"); const sm = n <= 14, q = (x) => (x === "" ? "–" : x);
    push(0, ["Chia ngoặc thành hai chuỗi ít lồng nhau", "Split brackets into two shallow strings"], ["Mỗi ký tự nhận nhãn 0 hoặc 1. <b>Mỗi nhóm phải là chuỗi ngoặc đúng</b>, và độ sâu lớn hơn trong hai nhóm phải nhỏ nhất.", "Each character gets label 0 or 1. <b>Each group must be a valid string</b>, and the larger of the two depths as small as possible."], { k: 0 });
    push(0, [`Từ độ sâu ${num(mx)} xuống còn ${num(Math.ceil(mx / 2))}`, `From depth ${numE(mx)} down to ${numE(Math.ceil(mx / 2))}`], [sm ? `Nhãn 1: ${S1}. Nhãn 0: ${q(S0)}.` : "Không thể tốt hơn.", sm ? `Label 1: ${S1}. Label 0: ${q(S0)}.` : "It cannot be better."], { k: sm ? n : 0 });
    push(1, ["Thử mọi cách gán nhãn?", "Try every labelling?"], [`${num(n)} ký tự có 2<sup>${num(n)}</sup>${n <= 20 ? ` = ${num(2 ** n)}` : ""} cách. Với 10.000 ký tự thì không tưởng.`, `${numE(n)} characters have 2<sup>${numE(n)}</sup>${n <= 20 ? ` = ${numE(2 ** n)}` : ""} ways. For 10,000 it is unthinkable.`], { k: 0 });
    push(2, ["Nhìn theo tầng", "Look at the levels"], [`Ở chỗ sâu nhất có ${num(mx)} dấu ( đang mở. Chia cho hai nhóm thì một nhóm phải giữ ít nhất <b>${num(Math.ceil(mx / 2))}</b>. Vậy hãy chia <b>xen kẽ các tầng</b>.`, `At the deepest point ${numE(mx)} ( are open. Shared by two groups, one must hold at least <b>${numE(Math.ceil(mx / 2))}</b>. So <b>alternate the levels</b>.`], { k: 0, lv: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.c === "(" ? [`( mở tầng ${t.d}: nhãn ${t.l}`, `( opens level ${t.d}: label ${t.l}`] : [`) đóng tầng ${t.d}: nhãn ${t.l}`, `) closes level ${t.d}: label ${t.l}`], t.c === "(" ? [t.l ? "Tầng lẻ thuộc nhóm 1." : "Tầng chẵn thuộc nhóm 0.", t.l ? "Odd levels belong to group 1." : "Even levels belong to group 0."] : ["Cùng nhãn với dấu ( của nó, nên cặp <b>không bị tách ra</b>.", "The same label as its own (, so the pair <b>is never split</b>."], { k: t.i + 1, lv: 1, i: t.i, lines: [t.c === "(" ? 1 : 2] })); else push(2, ["Đếm độ sâu, lấy chẵn lẻ", "Count the depth, take odd or even"], ["Chỉ một biến đếm.", "Just one counter."], { k: 0, lines: [1, 2] });
    if (sm) push(2, [`Tách ra: sâu ${d1} và ${d0}`, `Pull them apart: depths ${d1} and ${d0}`], ["Cả hai đều là chuỗi ngoặc đúng.", "Both are valid strings."], { k: n, sp: 1, lines: [3] });
    end([sm && n <= 12 ? `<b>${answer.join(", ")}</b>` : `Mỗi chuỗi sâu nhiều nhất <b>${num(Math.ceil(mx / 2))}</b>.`, sm && n <= 12 ? `<b>${answer.join(", ")}</b>` : `Each string has depth at most <b>${numE(Math.ceil(mx / 2))}</b>.`], ["Một lượt, một biến đếm: <b>O(n)</b>.", "One pass, one counter: <b>O(n)</b>."], ["Tìm trước <b>mức không thể vượt qua</b>, rồi tìm cách đạt đúng mức đó.", "First find <b>the bound nobody can beat</b>, then a way to reach it."], { k: sm ? n : 0, sp: 1 });
    return { answer, steps, s: sm ? s : "", V, lb: answer, mx, n, sm, out: num(Math.ceil(mx / 2)), outE: numE(Math.ceil(mx / 2)), answer };
  },

  draw(st, g, { s, V, lb, mx, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(the string is too long to draw)"]); else { const sw = 58, u = Math.min(40, (W - sw - 10) / n), x0 = sw + (W - sw - 10 - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, h = 38, L = st.sp ? 2 : mx, y0 = y + 20, Y = (i) => (st.sp ? y0 + (lb[i] ? 0 : 1) * h : y0 + (mx - V[i]) * h); for (let q = 0; q < L; q++) { const lv = st.sp ? 1 - q : mx - q, odd = st.sp ? lv === 1 : lv % 2 === 1; g.text("t" + q, sw - 8, y0 + q * h, st.sp ? [`nhãn ${lv}`, `label ${lv}`] : [`tầng ${lv}`, `level ${lv}`], { size: 12.5, c: st.lv || st.sp ? (odd ? "g1" : "g0") : "soft", a: "end" }); g.line("hl" + q, sw, y0 + q * h, W - 6, y0 + q * h, { c: "line", w: 1.2 }); } [...s].forEach((c, i) => { const dn = i < st.k, cu = st.i === i; g.box("c" + i, X(i), Y(i), u - 4, 30, { t: c, size: 17, bold: true, r: 7, c: dn ? (lb[i] ? "g1" : "g0") : "soft", fill: dn ? "tint" : "pane", on: cu }); }); y = y0 + (L - 1) * h + 26; for (let i = 0; i < n; i++) g.text("lb" + i, X(i), y + 4, i < st.k ? String(lb[i]) : "·", { size: 14, bold: true, c: i < st.k ? (lb[i] ? "g1" : "g0") : "line" }); y += 18; }
    if (st.done) ans([`sâu nhiều nhất ${out}`, `depth at most ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
