const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1410, HTML Entity Parser. Read the text once from left to right. At each ampersand try the six known entities; what has been written out is never read again, so nothing can be decoded twice. Viewers play, pause, step or scrub, switch language, change speed and try random short texts with entities.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["x&lt;y &amp;gt; &no;"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["&amp;gt;"] },
    ex1: { name: ["Không có gì để đổi", "Nothing to replace"], input: ["no entities"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => ["a", "b", " ", "&", "&lt;", "&gt;", "&amp;", "&apos;", "lt;", "gt;"][r(0, 9)]).join("") || "a"];
  },
  code: [
    ["bảng:     &quot; → \"     &apos; → '     &amp; → &     &gt; → >     &lt; → <     &frasl; → /", "table:     &quot; → \"     &apos; → '     &amp; → &     &gt; → >     &lt; → <     &frasl; → /"],
    ["i = 0,     lặp khi chưa hết chuỗi:", "i = 0,     while the text goes on:"],
    ["    ở i là \"&\" và một mục trong bảng bắt đầu đúng tại i:     ghi ký tự của nó,     nhảy qua cả mục", "    \"&\" at i and an entry of the table starts right at i:     write its character,     jump past the entry"],
    ["    ngược lại:     ghi nguyên ký tự ở i,     i + 1", "    otherwise:     write the character at i as it is,     i + 1"],
    ["trả về phần đã ghi", "return what was written"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const E = { "&quot;": '"', "&apos;": "'", "&amp;": "&", "&gt;": ">", "&lt;": "<", "&frasl;": "/" }, X = (x) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;"), n = s.length, U = [], out = []; let i = 0; while (i < n) { let e = null; if (s[i] === "&") for (const k in E) if (s.startsWith(k, i)) { e = k; break; } if (e) { out.push(E[e]); U.push({ t: 1, a: i, b: i + e.length, o: out.length, w: e }); i += e.length; } else { const lone = s[i] === "&", l = U[U.length - 1]; out.push(s[i]); if (!lone && l && l.t === 0) { l.b = i + 1; l.o = out.length; } else U.push({ t: lone ? 2 : 0, a: i, b: i + 1, o: out.length }); i++; } } const answer = out.join(""), sm = n <= 26 && U.length <= 12, dbl = Object.entries(E).sort((a, b) => (a[0] === "&amp;" ? -1 : b[0] === "&amp;" ? 1 : 0)).reduce((x, [k, v]) => x.split(k).join(v), s), ec = U.filter((u) => u.t === 1).length, q = (x) => `<b>${X(x)}</b>`; let o0 = 0; U.forEach((u) => { u.oa = o0; o0 = u.o; });
    push(0, ["Đổi các mã HTML thành ký tự thật", "Turn HTML codes into real characters"], [`Có sáu mã: ${Object.keys(E).map((k) => `<b>${X(k)}</b>`).join(", ")}. Thay mỗi mã bằng ký tự của nó, <b>mọi thứ khác giữ nguyên</b>.`, `There are six codes: ${Object.keys(E).map((k) => `<b>${X(k)}</b>`).join(", ")}. Replace each by its character and <b>leave everything else alone</b>.`], { k: 0 });
    push(0, ec ? [`Đổi được ${num(ec)} mã`, `${numE(ec)} code${es(ec)} replaced`] : ["Không đổi gì", "Nothing changes"], [sm ? `Kết quả: ${q(answer)}` : "Phần còn lại giữ nguyên.", sm ? `Result: ${q(answer)}` : "The rest stays the same."], { k: U.length });
    push(1, ["Thay lần lượt từng mã trong cả chuỗi?", "Replace the codes one after another?"], dbl !== answer && sm ? [`Thay &amp;amp; trước thì sinh ra mã mới, rồi lại bị thay tiếp: ${q(dbl)}. Mỗi chỗ chỉ được giải mã <b>một lần</b>.`, `Replacing &amp;amp; first creates a new code, which is then replaced again: ${q(dbl)}. Each spot may be decoded only <b>once</b>.`] : ["Nguy hiểm: thay &amp;amp; trước có thể <b>sinh ra mã mới</b> rồi bị thay tiếp. Mỗi chỗ chỉ được giải mã một lần.", "Risky: replacing &amp;amp; first may <b>create a new code</b> that is replaced again. Each spot may be decoded only once."], { k: 0 });
    push(2, ["Đọc một lượt, không nhìn lại", "Read once, never look back"], ["Đi từ trái sang phải. Thứ đã ghi ra thì <b>không bao giờ đọc lại</b>, nên không thể giải mã hai lần.", "Go from left to right. What is written out is <b>never read again</b>, so nothing is decoded twice."], { k: 0, lines: [0, 1] });
    if (sm) U.forEach((u, z) => push(2, u.t === 1 ? [`Gặp ${u.w}: ghi ${E[u.w]}`, `Found ${u.w}: write ${E[u.w]}`] : u.t === 2 ? ["Dấu & đứng một mình", "An & on its own"] : ["Ký tự thường: chép nguyên", "Plain characters: copy"], u.t === 1 ? [`Nhảy qua cả ${u.w.length} ký tự của mã.`, `Jump past all ${u.w.length} characters of the code.`] : u.t === 2 ? ["Không mã nào trong bảng bắt đầu tại đây, nên ghi & rồi đi tiếp một bước.", "No code in the table starts here, so write & and move one step."] : [`Chép ${q(s.slice(u.a, u.b).trim() || "dấu cách")}.`, `Copy ${q(s.slice(u.a, u.b).trim() || "the space")}.`], { k: z + 1, now: z, lines: u.t === 1 ? [1, 2] : [1, 3] })); else push(2, ["Mỗi ký tự xử lý một lần", "Each character is handled once"], ["Tại mỗi dấu &amp; thử sáu mã.", "At each &amp; try the six codes."], { k: 0, lines: [1, 2, 3] });
    end([sm ? q(answer) : `Đã đổi ${num(ec)} mã.`, sm ? q(answer) : `${numE(ec)} codes replaced.`], ["Mỗi vị trí thử tối đa sáu mã ngắn: <b>O(n)</b>.", "At most six short codes tried per position: <b>O(n)</b>."], ["Nhiều phép thay có thể <b>ảnh hưởng lẫn nhau</b>? Quét một lượt và ghi ra chỗ khác.", "Several replacements may <b>affect each other</b>? Scan once and write to a new place."], { k: U.length, lines: [4] });
    return { answer, steps, s: sm ? s : "", O: sm ? out : [], U: sm ? U : [], n, sm, answer };
  },

  draw(st, g, { s, O, U, n, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(text too long to draw)"]); else { const sw = 58, u = 26, per = Math.min(n, Math.floor((W - sw - 10) / u)), x0 = Math.max(sw, W / 2 - (per * u) / 2 + 20), h = 33, of = (i) => U.findIndex((q) => i >= q.a && i < q.b), oo = (i) => U.findIndex((q) => i >= q.oa && i < q.o), pos = (i, y0) => [x0 + ((i % per) + 0.5) * u, y0 + (Math.floor(i / per) + 0.5) * h]; let y0 = y + 4; g.text("l0", x0 - 8, y0 + h / 2, ["đọc", "read"], { size: 13.5, c: "soft", a: "end" }); [...s].forEach((c, i) => { const [x, yy] = pos(i, y0), q = of(i), dn = q < st.k, cur = st.now === q, t = U[q].t; g.box("s" + i, x, yy, u - 3, h - 6, { t: c === " " ? "" : c, size: 15, bold: true, r: 5, c: cur ? (t === 1 ? "g2" : "g1") : dn ? "line" : "g0", fill: dn && !cur ? "pane" : "tint", dim: dn && !cur && st.now != null, on: cur }); }); y0 += Math.ceil(n / per) * h + 12; g.text("l1", x0 - 8, y0 + h / 2, ["ghi", "write"], { size: 13.5, c: "soft", a: "end" }); g.line("ln", x0, y0 - 5, x0 + per * u, y0 - 5, { c: "line", w: 1.5 }); O.forEach((c, i) => { const q = oo(i); if (q >= st.k) return; const [x, yy] = pos(i, y0), cur = st.now === q, t = U[q].t; g.box("o" + i, x, yy, u - 3, h - 6, { t: c === " " ? "" : c, size: 15, bold: true, r: 5, c: t === 1 ? "g2" : cur ? "g1" : "g0", fill: "tint", on: cur }); }); y = y0 + Math.ceil(O.length / per) * h + 6; }
    if (st.done && sm) ans(["Xong", "Done"]);
    g.text("floor", 0, y, "");
  },
};
