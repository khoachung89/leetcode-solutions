const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1616, Split Two Strings to Make Palindrome. Match the start of one string with the end of the other for as long as possible. The middle that is left comes whole from a single string, so only two pieces need checking. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abxqcdef", "zwmnnmba"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["ulacfd", "jizalu"] },
    ex1: { name: ["Không cách cắt nào được", "No cut works"], input: ["xbdef", "xecab"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8), L = () => "abc"[r(0, 2)]; let A = arr(n, L), B = arr(n, L); if (r(0, 2)) { const p = arr(Math.ceil(n / 2), L), w = p.concat(p.slice(0, Math.floor(n / 2)).reverse()), c = r(0, n); A = w.slice(0, c).concat(arr(n - c, L)); B = arr(c, L).concat(w.slice(c)); if (r(0, 1)) [A, B] = [B, A]; } return [A.join(""), B.join("")];
  },
  code: [
    ["thử(x, y):", "try(x, y):"],
    ["    i từ đầu x,     j từ cuối y:     tiến vào khi x[i] = y[j]", "    i from the start of x,     j from the end of y:     move in while x[i] = y[j]"],
    ["    trả về x[i … j] đối xứng     hoặc y[i … j] đối xứng", "    return x[i … j] is a palindrome     or y[i … j] is"],
    ["trả về thử(a, b) hoặc thử(b, a)", "return try(a, b) or try(b, a)"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = a.length, pal = (s) => { for (let i = 0, j = s.length - 1; i < j; i++, j--) if (s[i] !== s[j]) return false; return true; }, sm = n <= 10, go = (x, y) => { let i = 0, j = n - 1; while (i < j && x[i] === y[j]) { i++; j--; } const px = pal(x.slice(i, j + 1)), py = pal(y.slice(i, j + 1)); return { i, j, px, py, ok: px || py, res: px ? x.slice(0, j + 1) + y.slice(j + 1) : py ? x.slice(0, i) + y.slice(i) : null, cut: px ? j + 1 : i }; }, D = [go(a, b)]; if (!D[0].ok) D.push(go(b, a)); const last = D[D.length - 1], answer = last.ok, dir = D.length - 1, full = answer ? { sw: dir, m: 0, res: last.cut, rs: last.res } : {};
    push(0, ["Cắt chéo rồi ghép", "Cut and cross over"], ["Cắt hai chuỗi ở <b>cùng một chỗ</b>, lấy phần đầu chuỗi này ghép với phần cuối chuỗi kia. Có cách nào ra chuỗi <b>đọc xuôi ngược như nhau</b>?", "Cut both strings at the <b>same place</b> and join one's start with the other's end. Can the result <b>read the same both ways</b>?"], {});
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? [sm ? `Ghép được <b>${last.res}</b>.` : "Có một chỗ cắt được.", sm ? `It gives <b>${last.res}</b>.` : "Some cut works."] : ["Mọi chỗ cắt đều hỏng.", "Every cut fails."], full);
    push(1, ["Thử mọi chỗ cắt?", "Try every cut?"], [`Có ${num(n + 1)} chỗ cắt, hai kiểu ghép, mỗi lần lại dò cả chuỗi: <b>O(n²)</b>.`, `There are ${numE(n + 1)} cuts and two ways to join, each checked in full: <b>O(n²)</b>.`], {});
    push(2, ["Ghép vỏ ngoài càng sâu càng tốt", "Match the outside as deep as possible"], ["Chữ đầu của x phải bằng chữ cuối của y, rồi tới cặp bên trong. Khớp càng nhiều thì <b>phần giữa càng ngắn</b>, càng dễ đối xứng.", "The first letter of x must equal the last of y, then the next pair in. The more we match, the <b>shorter the middle</b>, and the easier it is."], { sw: 0, m: 0, lines: [0] });
    if (sm) D.forEach((d, q) => { const [x, y] = q ? [b, a] : [a, b], nx = q ? "b" : "a", ny = q ? "a" : "b"; if (q) push(2, ["Đổi vai: đầu của b, cuối của a", "Swap roles: start of b, end of a"], ["Kiểu ghép thứ nhất không được, thử kiểu còn lại.", "The first way failed, so try the other."], { sw: 1, m: 0, lines: [3] }); for (let t = 1; t <= d.i; t++) push(2, [`${x[t - 1]} = ${y[n - t]}: khớp`, `${x[t - 1]} = ${y[n - t]}: match`], [`Cặp thứ ${t} từ ngoài vào.`, `Pair ${t} from the outside.`], { sw: q, m: t, lines: [1] }); const seg = (s) => s.slice(d.i, d.j + 1); push(2, d.i > d.j ? ["Khớp hết!", "All matched!"] : d.i === d.j ? ["Chỉ còn một chữ ở giữa", "One letter left in the middle"] : d.ok ? ["Phần giữa đối xứng ✓", "The middle is a palindrome ✓"] : ["Phần giữa không đối xứng ✗", "The middle fails ✗"], d.i >= d.j ? ["Lấy phần giữa từ chuỗi nào cũng được.", "The middle may come from either string."] : [`${x[d.i]} ≠ ${y[d.j]}. Phần giữa phải lấy nguyên từ ${nx} là <b>${seg(x)}</b> ${d.px ? "✓" : "✗"}, hoặc từ ${ny} là <b>${seg(y)}</b> ${d.py ? "✓" : "✗"}.`, `${x[d.i]} ≠ ${y[d.j]}. The middle must come whole from ${nx}, <b>${seg(x)}</b> ${d.px ? "✓" : "✗"}, or from ${ny}, <b>${seg(y)}</b> ${d.py ? "✓" : "✗"}.`], { sw: q, m: d.i, mid: [d.i, d.j], px: d.px, py: d.py, res: d.ok ? d.cut : null, rs: d.res, lines: [2] }); }); else push(2, ["Khớp từ ngoài vào", "Match from the outside"], ["Dừng ở cặp khác nhau đầu tiên, rồi xét phần giữa.", "Stop at the first differing pair, then check the middle."], { lines: [1, 2, 3] });
    end(answer ? ["Ghép được chuỗi đối xứng: <b>true</b>.", "A palindrome can be made: <b>true</b>."] : ["Không cách nào được: <b>false</b>.", "No way works: <b>false</b>."], ["Vài lượt dò: <b>O(n)</b>, nhớ <b>O(1)</b>.", "A few scans: <b>O(n)</b>, memory <b>O(1)</b>."], ["Tham lam từ <b>ngoài vào trong</b>, tới lúc hết lựa chọn thì chỉ còn phần giữa để xét.", "Be greedy from the <b>outside in</b>; when choices run out, only the middle needs checking."], { ...full, lines: [3] });
    return { answer, steps, a: sm ? a : "", b: sm ? b : "", n, sm, answer };
  },

  draw(st, g, { a, b, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const sw = 22, u = Math.min(38, (W - sw - 10) / n), x0 = (W - sw - n * u) / 2 + sw, X = (i) => x0 + (i + 0.5) * u, y0 = y + 22, y1 = y0 + 62, has = st.sw != null, xr = st.sw ? 1 : 0; [[a, y0, "a"], [b, y1, "b"]].forEach(([s, yy, nm], r) => { g.text("n" + nm, x0 - 14, yy, nm, { size: 16, bold: true }); const isX = r === xr; [...s].forEach((c, i) => { const used = has && st.res != null ? (isX ? i < st.res : i >= st.res) : false, mt = has && !used && st.res == null ? (isX ? i < st.m : i >= n - st.m) : false, md = has && st.res == null && st.mid && i >= st.mid[0] && i <= st.mid[1]; g.box(nm + i, X(i), yy, u - 4, 36, { t: c, size: 19, bold: true, r: 7, c: used || mt ? "g2" : md ? "red" : isX && has ? "g0" : has ? "g1" : "line", fill: has || used ? "tint" : "pane", on: used || (st.m > 0 && !st.mid && (isX ? i === st.m - 1 : i === n - st.m)), dim: has && st.res != null && !used }); }); }); if (has && st.res == null) for (let t = 0; t < st.m; t++) g.line("m" + t, X(t), xr ? y1 - 19 : y0 + 19, X(n - 1 - t), xr ? y0 + 19 : y1 - 19, { c: "g2", w: 2 }); y = y1 + 26; if (st.rs) { y += 6; cells("r", [...st.rs], (c, i) => (i < st.res ? (xr ? "g1" : "g0") : xr ? "g0" : "g1"), { idx: false, max: 34, h: 32, size: 18 }); } }
    if (st.done) ans(answer ? ["Được: true", "Yes: true"] : ["Không: false", "No: false"]);
    g.text("floor", 0, y, "");
  },
};
