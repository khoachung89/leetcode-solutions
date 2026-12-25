const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1190, Reverse Substrings Between Each Pair of Parentheses. Do not reverse anything. Walk along the string; at a bracket jump to its partner and turn round. The letters come out in their final order. Viewers play, pause, step or scrub, switch language, change speed and try random letters and balanced brackets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["(ab(cd)e)"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["(u(love)i)"] },
    ex1: { name: ["Hai cặp cạnh nhau", "Two pairs side by side"], input: ["a(bc)d(ef)g"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const f = (d) => { let o = ""; for (let q = r(1, 3); q--;) o += d && r(0, 2) === 0 ? "(" + f(d - 1) + ")" : "abcdefg"[r(0, 6)]; return o; }; return [f(2)];
  },
  code: [
    ["dùng ngăn xếp tìm dấu ngoặc ghép cặp của mỗi dấu", "use a stack to find each bracket's partner"],
    ["i = 0,     bước = +1", "i = 0,     step = +1"],
    ["lặp khi còn trong chuỗi:", "while inside the string:"],
    ["    s[i] là chữ:     ghi chữ đó", "    s[i] is a letter:     write it"],
    ["    s[i] là dấu ngoặc:     nhảy sang dấu ghép cặp,     đổi chiều", "    s[i] is a bracket:     jump to its partner,     turn round"],
    ["    đi tiếp một bước", "    take one step on"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, pr = Array(n).fill(-1), sk = [], PL = []; let dep = 0; [...s].forEach((c, i) => { if (c === "(") { sk.push(i); dep = Math.max(dep, sk.length); } else if (c === ")") { const j = sk.pop(); pr[i] = j; pr[j] = i; PL.push([j, i]); } }); const out = [], ix = [], T = []; let i = 0, d = 1; while (i < n) { if (pr[i] >= 0) { const f = i; i = pr[i]; d = -d; T.push({ j: 1, f, t: i, d, o: out.length }); i += d; } else { const a = i; const fr = out.length; while (i >= 0 && i < n && pr[i] < 0) { out.push(s[i]); ix.push(i); i += d; } T.push({ j: 0, a, b: i - d, d, o: out.length, w: out.slice(fr).join("") }); } } const answer = out.join(""), sm = n <= 13 && T.length <= 13, q = (x) => (x === "" ? '""' : x.length > 16 ? x.slice(0, 15) + "…" : x);
    push(0, ["Đảo ngược phần trong mỗi cặp ngoặc", "Reverse what is inside each pair"], ["Làm từ <b>cặp trong cùng ra ngoài</b>, rồi bỏ hết dấu ngoặc.", "Work from the <b>innermost pair outwards</b>, then drop all brackets."], { o: 0 });
    push(0, [`Kết quả: ${q(answer)}`, `Result: ${q(answer)}`], [`Có ${num(PL.length)} cặp ngoặc, lồng nhau tối đa ${num(dep)} tầng.`, `There ${PL.length === 1 ? "is" : "are"} ${numE(PL.length)} pair${es(PL.length)}, nested at most ${numE(dep)} deep.`], { o: 0 });
    push(1, ["Đảo thật từng cặp một?", "Really reverse pair by pair?"], ["Đúng, nhưng chữ nằm sâu bị đảo <b>một lần cho mỗi tầng</b>. Lồng nhiều tầng thì tốn O(n²).", "Correct, but a deep letter is reversed <b>once per level</b>. With deep nesting that is O(n²)."], { o: 0 });
    push(2, ["Mỗi cặp ngoặc là một lối tắt", "Each pair is a shortcut"], ["Đọc đoạn trong ngoặc <b>từ phải sang trái</b> thì cũng như đã đảo. Vậy gặp dấu ngoặc: nhảy sang dấu kia và <b>quay đầu</b>.", "Reading the inside <b>from right to left</b> is the same as reversing it. So at a bracket, jump to the other one and <b>turn round</b>."], { o: 0, p: 1, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, t.j ? [`Gặp ngoặc ở ${t.f}: nhảy sang ${t.t}, quay đầu`, `Bracket at ${t.f}: jump to ${t.t}, turn round`] : [`Đọc ${t.d > 0 ? "sang phải" : "sang trái"}: ${t.w}`, `Read to the ${t.d > 0 ? "right" : "left"}: ${t.w}`], t.j ? [`Giờ đi ${t.d > 0 ? "sang phải →" : "sang trái ←"}.`, `Now walking ${t.d > 0 ? "right →" : "left ←"}.`] : [`Đã ghi được <b>${q(answer.slice(0, t.o))}</b>.`, `Written so far: <b>${q(answer.slice(0, t.o))}</b>.`], { o: t.o, p: 1, t, lines: t.j ? [2, 4, 5] : [2, 3, 5] })); else push(2, ["Đi hết chuỗi như vậy", "Walk the whole string this way"], [`${num(T.length)} chặng.`, `${numE(T.length)} stretches.`], { o: 0, p: 1, lines: [2, 3, 4, 5] });
    end([`<b>${q(answer)}</b>`, `<b>${q(answer)}</b>`], ["Mỗi chữ đọc một lần, mỗi dấu ngoặc đi qua hai lần: <b>O(n)</b>.", "Each letter is read once, each bracket passed twice: <b>O(n)</b>."], ["Thay vì biến đổi dữ liệu nhiều lần, hãy <b>đọc nó theo thứ tự cuối cùng</b>.", "Instead of transforming data again and again, <b>read it in the final order</b>."], { o: answer.length, p: 1 });
    return { answer, steps, s: sm ? s : "", PL: sm ? PL : [], ix: sm ? ix : [], n, sm, tx: q(answer), answer };
  },

  draw(st, g, { s, PL, ix, n, sm, tx, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(the string is too long to draw)"]); else { const u = Math.min(40, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, mx = Math.max(0, ...PL.map(([a, b]) => b - a)), y0 = y + (PL.length ? Math.min(54, 16 + mx * 6) : 0) + 22, t = st.t; if (st.p) PL.forEach(([a, b]) => { const on = t && t.j && (t.f === a || t.f === b); g.line("a" + a, X(on ? t.f : a), y0 - 19, X(on ? t.t : b), y0 - 19, { c: on ? "g1" : "g3", w: on ? 4 : 2, bend: (on && t.f > t.t ? -1 : 1) * (14 + (b - a) * 5), arrow: !!on }); }); const now = t && !t.j ? ix.slice(st.o - (Math.abs(t.b - t.a) + 1), st.o) : []; [...s].forEach((c, i) => { const br = c === "(" || c === ")", dn = ix.indexOf(i) >= 0 && ix.indexOf(i) < st.o, hot = now.includes(i), hb = t && t.j && (i === t.f || i === t.t); g.box("c" + i, X(i), y0, u - 4, 32, { t: c, size: 17, bold: br || hot, r: 6, c: hb ? "g1" : hot ? "g2" : br ? "g3" : dn ? "line" : "g0", fill: dn && !hot ? "pane" : "tint", on: !!hb || hot, dim: dn && !hot }); }); y = y0 + 22; if (t && !t.j) { const lo = Math.min(t.a, t.b), hi = Math.max(t.a, t.b); g.line("dir", X(t.d > 0 ? lo : hi) - t.d * u * 0.4, y + 6, X(t.d > 0 ? hi : lo) + t.d * u * 0.4, y + 6, { c: "g2", w: 4, arrow: true }); } else if (t) { g.line("dir", X(t.t), y + 6, X(t.t) + t.d * Math.min(26, u), y + 6, { c: "g1", w: 4, arrow: true }); } y += 20; const m = answer.length, v = Math.min(36, (W - 14) / Math.max(1, m)); for (let i = 0; i < m; i++) { const f = i < st.o; g.box("o" + i, W / 2 + (i - (m - 1) / 2) * v, y + 16, v - 4, 30, { t: f ? answer[i] : "", size: 16, bold: true, r: 6, c: f ? "g2" : "line", fill: f ? "tint" : "pane", dash: !f, on: f && now.includes(ix[i]) }); } y += m ? 38 : 0; }
    if (st.done) ans(tx);
    g.text("floor", 0, y, "");
  },
};
