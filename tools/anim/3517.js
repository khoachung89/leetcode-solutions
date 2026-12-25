const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3517, Smallest Palindromic Rearrangement I. A palindrome is decided by its first half, and that half always uses the same letters. Sort it with a 26-slot counter, keep the middle letter, and mirror. Viewers play, pause, step or scrub, switch language, change speed and try random palindromes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bdacacadb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["babab"] },
    ex1: { name: ["Độ dài chẵn", "Even length"], input: ["zyxxyz"] },
    ex2: { name: ["Một chữ", "One letter"], input: ["z"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const h = arr(r(2, 5), () => "abcde"[r(0, 4)]); return [h.join("") + (r(0, 1) ? "abcde"[r(0, 4)] : "") + h.reverse().join("")];
  },
  code: [
    ["đếm các chữ trong nửa đầu của s", "count the letters in the first half of s"],
    ["nửa = các chữ a … z theo số đếm     (nửa đầu đã sắp xếp)", "half = letters a … z by their counts     (the sorted first half)"],
    ["giữa = chữ ở giữa nếu độ dài lẻ,   ngược lại rỗng", "mid = the middle letter if the length is odd,   else empty"],
    ["trả về nửa + giữa + nửa đảo ngược", "return half + mid + half reversed"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, h = n >> 1, cn = new Map(); for (const c of s.slice(0, h)) cn.set(c, (cn.get(c) || 0) + 1); const K = [...cn].sort((a, b) => (a[0] < b[0] ? -1 : 1)), H = K.map(([c, k]) => c.repeat(k)).join(""), mid = n % 2 ? s[h] : "", answer = H + mid + [...H].reverse().join(""), sm = n <= 15, sh = (t) => (t.length > 15 ? t.slice(0, 6) + "…" + t.slice(-6) : t);
    push(0, ["Xếp lại chữ để được chuỗi đối xứng nhỏ nhất", "Rearrange into the smallest palindrome"], ["Vẫn dùng <b>đúng các chữ đó</b>, đọc xuôi hay ngược đều như nhau.", "Use <b>exactly the same letters</b>, reading the same both ways."], {});
    push(0, [`Đáp án: ${sh(answer)}`, `The answer: ${sh(answer)}`], ["Nhỏ nhất theo <b>thứ tự từ điển</b>.", "Smallest in <b>dictionary order</b>."], { p: n, pm: true });
    push(1, ["Thử mọi cách xếp?", "Try every arrangement?"], ["Số cách tăng theo <b>giai thừa</b>, không thể thử hết.", "The number of ways grows like a <b>factorial</b>."], {});
    push(1, ["Sắp xếp cả chuỗi?", "Sort the whole string?"], ["Chuỗi sắp xếp <b>không còn đối xứng</b> nữa.", "A sorted string is generally <b>no longer a palindrome</b>."], {});
    push(2, ["Chỉ cần nhìn nửa đầu", "Only the first half matters"], [n > 1 ? `Nửa đầu có <b>${num(h)}</b> chữ, đúng một nửa số lần của mỗi chữ${mid ? ". Chữ ở giữa <b>phải đứng yên</b>" : ""}.` : "Chỉ có một chữ, nó đứng giữa.", n > 1 ? `It has <b>${numE(h)}</b> letter${es(h)}, half of every letter's count${mid ? ". The middle one <b>must stay</b>" : ""}.` : "There is one letter, and it is the middle."], { hf: true, lines: [0] });
    let q = 0; if (sm) K.forEach(([c, k], i) => { q += k; push(2, [`Chữ ${c}: ${num(k)} cặp`, `Letter ${c}: ${numE(k)} pair${es(k)}`], i ? ["Đặt tiếp vào <b>hai ô trống ngoài cùng</b>.", "Place it in the <b>outermost empty slots</b>, on both sides."] : ["Chữ nhỏ nhất đứng <b>ngoài cùng</b>, cả hai đầu.", "The smallest letter goes <b>outermost</b>, at both ends."], { hf: true, ct: true, p: q, k: i, fr: q - k, lines: [1, 3] }); }); else push(2, ["Đặt các chữ từ nhỏ tới lớn", "Place letters from small to large"], ["Mỗi chữ đặt đối xứng ở hai đầu, tiến dần vào giữa.", "Each letter goes on both ends, moving inward."], { hf: true, lines: [1, 3] });
    if (mid) push(2, [`Chữ ${mid} đứng giữa`, `Letter ${mid} in the middle`], ["Nó có số lần lẻ nên không có chỗ nào khác.", "It appears an odd number of times, so it has no other place."], { hf: true, ct: true, p: h, pm: true, md: true, lines: [2, 3] });
    end([`Kết quả: <b>${sh(answer)}</b>.`, `Result: <b>${sh(answer)}</b>.`], ["Chỉ có 26 chữ nên đếm là đủ: <b>O(n)</b>.", "Only 26 letters, so counting is enough: <b>O(n)</b>."], ["Chuỗi đối xứng? <b>Chỉ giải nửa đầu</b>, nửa sau là bản soi gương.", "A palindrome? <b>Solve the first half</b>; the rest is its mirror."], { p: h, pm: true, ct: true, lines: [3] });
    return { answer, steps, s: sm ? s : "", K, H: sm ? H : "", h, n, sm };
  },

  draw(st, g, { s, K, H, h, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const col = new Map(K.map(([c], i) => [c, ["g0", "g1", "g3", "g4", "g2"][i % 5]])), odd = n % 2; note("h1", ["chuỗi ban đầu:", "original string:"], { size: 13 }); cells("a", [...s], (c, i) => (st.hf ? (i < h ? col.get(c) : odd && i === h ? "ink!" : "-") : ""), { idx: false, max: 40, h: 34 });
    y += 4; note("h2", st.ct ? ["đếm trong nửa đầu:", "counts in the first half:"] : [" ", " "], { size: 13 }); const cy = y; if (st.ct && K.length) chips("z", K.map(([c, k]) => `${c}: ${k}`), (_, i) => col.get(K[i][0]) + (i === st.k ? "!" : i > (st.k ?? 99) ? "-" : ""), { size: 15 }); y = cy + 38; note("h3", ["kết quả:", "result:"], { size: 13 }); const p = Math.min(st.p || 0, h); cells("r", [...answer].map((c, i) => { const d = Math.min(i, n - 1 - i); return odd && i === h ? (st.pm ? c : "") : d < p ? c : ""; }), (c, i) => { const d = Math.min(i, n - 1 - i); return odd && i === h ? (st.pm ? "ink!" : "") : d < p ? (col.get(c) || "") + (st.fr != null && d >= st.fr ? "!" : "") : ""; }, { idx: false, max: 40, h: 34 }); }
    if (st.done) ans(sm ? [answer, answer] : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
