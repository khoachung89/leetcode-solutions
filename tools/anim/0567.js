const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 567, Permutation in String. A rearrangement has the same letter counts, nothing more. Slide a window as long as the first string over the second; each step only one letter enters and one leaves, and we just count how many letters still disagree. Viewers play, pause, step or scrub, switch language, change speed and try random short strings over three letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aab", "cabbaba"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["ab", "eidbaooo"] },
    ex1: { name: ["Không có", "None"], input: ["ab", "eidboaoo"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 4), () => "abc"[r(0, 2)]).join(""), arr(r(1, 9), () => "abc"[r(0, 2)]).join("")];
  },
  code: [
    ["k = dài s1,     dài hơn s2 thì trả về false", "k = length of s1,     longer than s2: return false"],
    ["đếm chữ của s1 và của k chữ đầu của s2", "count the letters of s1 and of the first k letters of s2"],
    ["lệch = số loại chữ có số lượng khác nhau", "off = number of letters whose counts differ"],
    ["lệch = 0:     trả về true", "off = 0:     return true"],
    ["với mỗi bước trượt:", "for each slide:"],
    ["    thêm chữ mới vào,     bỏ chữ cũ ra,     sửa “lệch”", "    add the new letter,     remove the old one,     adjust “off”"],
    ["    lệch = 0:     trả về true", "    off = 0:     return true"],
    ["trả về false", "return false"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const k = a.length, n = b.length, CA = {}, W0 = {}, S = []; for (const c of a) CA[c] = (CA[c] || 0) + 1; let answer = false, at = -1; const off = () => { let d = 0; for (const c of new Set([...Object.keys(CA), ...Object.keys(W0)])) if ((CA[c] || 0) !== (W0[c] || 0)) d++; return d; }, ls = [...new Set(a + b)].sort(), sm = k <= 8 && n <= 14 && ls.length <= 8 && k <= n; if (k <= n) { for (let i = 0; i < k; i++) W0[b[i]] = (W0[b[i]] || 0) + 1; for (let i = 0; i + k <= n; i++) { if (i) { W0[b[i - 1]]--; W0[b[i + k - 1]] = (W0[b[i + k - 1]] || 0) + 1; } const d = off(); if (sm) S.push({ i, d, w: ls.map((c) => W0[c] || 0) }); if (!d) { answer = true; at = i; break; } } } const fac = k <= 10 ? [...Array(k)].reduce((x, _, i) => x * (i + 1), 1) : null, wd = (i) => b.slice(i, i + k);
    push(0, ["Có đoạn nào là s1 xếp lại không?", "Is some stretch a rearrangement of s1?"], [`${k <= 10 && n <= 20 ? `s1 = “${a}”, s2 = “${b}”. ` : ""}Tìm trong s2 một đoạn <b>liền nhau</b> gồm đúng các chữ của s1, <b>thứ tự nào cũng được</b>.`, `${k <= 10 && n <= 20 ? `s1 = “${a}”, s2 = “${b}”. ` : ""}Look in s2 for an <b>unbroken</b> stretch with exactly the letters of s1, <b>in any order</b>.`], { k: -1 });
    push(0, answer ? ["Có", "Yes"] : ["Không có", "No"], answer ? [sm ? `Đoạn “${wd(at)}” ở vị trí ${at}.` : `Ở vị trí ${num(at)}.`, sm ? `The stretch “${wd(at)}” at place ${at}.` : `At place ${numE(at)}.`] : [k > n ? "s1 còn dài hơn cả s2." : "Đoạn nào cũng lệch ít nhất một loại chữ.", k > n ? "s1 is longer than s2." : "Every stretch is off in some letter."], { k: answer && sm ? S.length - 1 : -1, fi: 1 });
    push(1, ["Thử mọi cách xếp lại s1?", "Try every rearrangement of s1?"], [`Có tới <b>${fac ? num(fac) : `${num(k)}!`}</b> cách${fac && fac < 100 ? ", và 10 chữ là hơn 3,6 triệu cách" : ""}. Mà thứ tự <b>không quan trọng</b>, chỉ cần số lượng từng chữ.`, `There are up to <b>${fac ? numE(fac) : `${numE(k)}!`}</b>${fac && fac < 100 ? ", and 10 letters give over 3.6 million" : ""}. Yet the order <b>does not matter</b>, only how many of each letter.`], { k: -1 });
    if (k > n) push(2, ["s1 dài hơn s2", "s1 is longer than s2"], ["Không đoạn nào đủ dài: <b>false</b> ngay.", "No stretch is long enough: <b>false</b> at once."], { k: -1, lines: [0] }); else { push(2, ["Trượt một cửa sổ, so bảng đếm", "Slide a window, compare the counts"], [`Cửa sổ luôn dài <b>${num(k)}</b>. Mỗi bước chỉ có <b>một chữ vào và một chữ ra</b>, nên không phải đếm lại. Nhớ số loại chữ còn <b>lệch</b>.`, `The window always has length <b>${numE(k)}</b>. Each step only <b>one letter enters and one leaves</b>, so nothing is recounted. Remember how many letters are still <b>off</b>.`], { k: -1, t: 1, lines: [0, 1, 2] }); if (sm) S.forEach((t, i) => push(2, i ? [`Thêm ${b[t.i + k - 1]}, bỏ ${b[t.i - 1]}: ${t.d ? `lệch ${t.d}` : "khớp!"}`, `Add ${b[t.i + k - 1]}, drop ${b[t.i - 1]}: ${t.d ? `${t.d} off` : "a match!"}`] : [`Cửa sổ đầu “${wd(0)}”: ${t.d ? `lệch ${t.d}` : "khớp!"}`, `First window “${wd(0)}”: ${t.d ? `${t.d} off` : "a match!"}`], t.d ? [`${ls.filter((c, j) => (CA[c] || 0) !== t.w[j]).map((c) => `<b>${c}</b>: có ${t.w[ls.indexOf(c)]}, cần ${CA[c] || 0}`).join("; ")}.`, `${ls.filter((c, j) => (CA[c] || 0) !== t.w[j]).map((c) => `<b>${c}</b>: has ${t.w[ls.indexOf(c)]}, needs ${CA[c] || 0}`).join("; ")}.`] : ["Mọi loại chữ đều đúng số lượng: <b>true</b>.", "Every letter has the right count: <b>true</b>."], { k: i, t: 1, lines: i ? (t.d ? [4, 5] : [4, 5, 6]) : t.d ? [1, 2] : [1, 2, 3] })); else push(2, ["Trượt tới hết", "Slide to the end"], [`${num(n - k + 1)} cửa sổ.`, `${numE(n - k + 1)} windows.`], { k: -1, lines: [4, 5, 6] }); if (!answer) push(2, ["Hết chuỗi mà không khớp", "The end without a match"], ["Trả về <b>false</b>.", "Return <b>false</b>."], { k: sm ? S.length - 1 : -1, t: 1, lines: [7] }); }
    end(answer ? ["Có: <b>true</b>.", "Yes: <b>true</b>."] : ["Không có: <b>false</b>.", "No: <b>false</b>."], ["Mỗi chữ vào một lần, ra một lần: <b>O(n)</b>.", "Every letter enters once and leaves once: <b>O(n)</b>."], ["“Xếp lại của nhau” nghĩa là <b>cùng bảng đếm</b>. Đoạn dài cố định thì dùng <b>cửa sổ trượt</b>.", "“Rearrangement” means <b>equal counts</b>. For a fixed length use a <b>sliding window</b>."], { k: sm ? S.length - 1 : -1, t: 1, fi: 1 });
    return { answer, steps, a: sm ? a : "", b: sm ? b : "", S: sm ? S : [], ls: sm ? ls : [], ca: sm ? ls.map((c) => CA[c] || 0) : [], k, sm, big: k > n, answer };
  },

  draw(st, g, { a, b, S, ls, ca, k, sm, big, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", big ? ["s1 dài hơn s2", "s1 is longer than s2"] : ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const n = b.length, t = S[st.k], ok = t && !t.d; const row = (key, s, lab, ck) => { const cw = Math.min(34, (W - 44) / n), x0 = (W + 26 - n * cw) / 2, yy = y + 20; g.text(key + "l", x0 - 6, yy, lab, { size: 13, a: "end", c: "soft" }); [...s].forEach((c, i) => g.box(key + i, x0 + (i + 0.5) * cw, yy, cw - 4, 30, { t: c, size: Math.min(16, cw * 0.55), bold: true, r: 5, ...look(ck(i)) })); y = yy + 24; return { x0, cw, yy }; }; row("a", a, "s1", () => "g3"); const q = row("b", b, "s2", (i) => (t && i >= t.i && i < t.i + k ? (ok ? "g2#" : i === t.i + k - 1 && st.k && !st.fi ? "g1#" : "g1") : t && i === t.i - 1 && !st.fi ? "red~" : "g0")); y += 4; if (st.t) { const m = ls.length, cw = Math.min(44, (W - 78) / m), x0 = (W + 62 - m * cw) / 2, y0 = y + 14; [["cần", "need"], ["có", "has"]].forEach((w, r) => g.text("w" + r, x0 - 8, y0 + 27 + r * 32, w, { size: 13, a: "end", c: "soft" })); ls.forEach((c, j) => { const x = x0 + (j + 0.5) * cw, v = t ? t.w[j] : null, bad = v != null && v !== ca[j]; g.text("h" + j, x, y0, c, { size: 15, bold: true }); g.box("n" + j, x, y0 + 27, cw - 5, 28, { t: String(ca[j]), size: 14.5, bold: true, r: 5, c: "g3", fill: "tint" }); g.box("v" + j, x, y0 + 59, cw - 5, 28, { t: v == null ? "" : String(v), size: 14.5, bold: true, r: 5, c: v == null ? "line" : bad ? "red" : "g2", fill: v == null ? "pane" : "tint", on: bad }); }); y = y0 + 82; note("of", t ? [`số loại chữ lệch: ${t.d}`, `letters off: ${t.d}`] : [" ", " "], { size: 14, bold: true, c: ok ? "g2" : "red" }); } }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
