const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3582, Generate Tag for Video Caption. Split the caption on runs of spaces, put every word in lower case, raise the first letter of every word except the first, join them after a hash sign and keep 100 characters. Viewers play, pause, step or scrub, switch language, change speed and try random captions of 2 to 4 words with messy capitals and spaces.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [" my  FIRST video clip"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["Leetcode daily streak achieved"] },
    ex1: { name: ["Dài quá 100 ký tự", "Longer than 100 characters"], input: ["supercalifragilisticexpialidocious Supercalifragilisticexpialidocious SUPERCALIFRAGILISTICEXPIALIDOCIOUS"] },
    ex2: { name: ["Chỉ có dấu cách", "Only spaces"], input: ["   "] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = ["cat", "sea", "sun", "blue", "tiny", "road", "trip", "rainy", "music", "day"], f = [(s) => s, (s) => s.toUpperCase(), (s) => s[0].toUpperCase() + s.slice(1), (s) => s[0] + s.slice(1).toUpperCase()]; return [" ".repeat(r(0, 2)) + arr(r(2, 4), () => f[r(0, 3)](w[r(0, 9)])).join(" ".repeat(r(1, 2)))];
  },
  code: [
    "tag = \"#\"",
    "for i, w in enumerate(caption.split()):",
    "    w = w.lower()",
    "    if i > 0:",
    "        w = w[0].upper() + w[1:]",
    "    tag += w",
    "return tag[:100]",
  ],

  record([S]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const U = (w) => w.slice(0, 1).toUpperCase() + w.slice(1).toLowerCase();
    let answer = "#", up = false, any = false; for (const ch of S) { if (ch === " ") up = any; else { answer += up ? ch.toUpperCase() : ch.toLowerCase(); up = false; any = true; } } const full = answer.length; answer = answer.slice(0, 100);
    const words = S.split(/ +/).filter(Boolean), out = words.map((w, i) => (i ? U(w) : w.toLowerCase())), k = words.length;
    if (("#" + out.join("")).slice(0, 100) !== answer) throw new Error("joining words differs from the character scan");
    const naive = ("#" + S.split(" ").map((w, i) => (i ? U(w) : w.toLowerCase())).join("")).slice(0, 100), sh = (s) => (s.length > 30 ? s.slice(0, 14) + "…" : s), pieces = S.split(" ").length, empt = S.split(" ").filter((w) => !w).length;
    push(0, ["Biến câu chú thích thành hashtag", "Turn a caption into a hashtag"], ["Các từ viết liền sau dấu #. Từ đầu viết thường hết, mỗi từ sau chỉ <b>viết hoa chữ đầu</b>. Giữ tối đa 100 ký tự.", "The words are joined after a #. The first is all lower case, each later one has only its <b>first letter in upper case</b>. Keep at most 100 characters."], { m: 0 });
    push(0, [`Kết quả dài ${answer.length} ký tự`, `The result has ${answer.length} character${es(answer.length)}`], k ? ["Dấu chấm giữa trong hình là một dấu cách của câu gốc.", "A middle dot in the picture stands for one space in the caption."] : ["Không có từ nào, nên chỉ còn dấu #.", "There are no words, so only the # is left."], { m: 0, tag: answer, good: 1 });
    push(1, ["Tách ở từng dấu cách?", "Split at every single space?"], empt ? [`Ta được ${pieces} mảnh, trong đó <b>${empt} mảnh rỗng</b>. ` + (naive !== answer ? "Mảnh rỗng đứng đầu chiếm mất chỗ “từ đầu tiên”, nên từ đầu thật bị viết hoa." : "Mảnh rỗng không có chữ đầu, nên lấy w[0] sẽ lỗi."), `That gives ${pieces} pieces, and <b>${empt} of them ${empt === 1 ? "is" : "are"} empty</b>. ` + (naive !== answer ? "An empty piece in front takes the place of the “first word”, so the real first word gets a capital." : "An empty piece has no first letter, so reading w[0] fails.")] : ["Câu này không sao. Nhưng nếu có dấu cách ở đầu hay hai dấu cách liền nhau, ta sẽ được <b>mảnh rỗng</b>.", "This caption survives. But a space in front, or two in a row, would give <b>empty pieces</b>."], { m: 1, tag: naive !== answer ? naive : null });
    push(1, ["Tách theo cụm dấu cách, rồi sửa từng từ", "Split on runs of spaces, then fix each word"], ["Bỏ hết mảnh rỗng. Mỗi từ: <b>viết thường toàn bộ trước</b>, sau đó mới viết hoa chữ đầu nếu không phải từ đầu tiên.", "Drop all empty pieces. For each word: <b>lower case everything first</b>, then raise the first letter unless it is the first word."], { m: 0 });
    push(2, [k ? `Tách được ${k} từ` : "Không tách được từ nào", k ? `The split gives ${k} word${es(k)}` : "The split gives no words"], ["Thẻ bắt đầu bằng dấu <b>#</b>.", "The tag starts with <b>#</b>."], { m: 2, k: -1, tag: "#", lines: [0, 1] });
    let tg = "#"; words.forEach((w, i) => { tg += out[i]; push(2, w === out[i] ? [`${i ? "" : "Từ đầu: "}${sh(w)} giữ nguyên`, `${i ? "" : "First word: "}${sh(w)} stays as it is`] : i ? [`${sh(w)} thành ${sh(out[i])}`, `${sh(w)} becomes ${sh(out[i])}`] : [`Từ đầu: ${sh(w)} thành ${sh(out[i])}`, `First word: ${sh(w)} becomes ${sh(out[i])}`], i ? ["Viết thường hết, rồi viết hoa <b>chữ đầu</b>, rồi nối vào thẻ.", "All lower case, then the <b>first letter</b> in upper case, then onto the tag."] : ["Từ đầu tiên viết thường <b>hoàn toàn</b>.", "The very first word is <b>entirely</b> in lower case."], { m: 2, k: i, tag: tg, lines: i ? [1, 2, 3, 4, 5] : [1, 2, 5] }); });
    push(2, full > 100 ? [`Dài ${full} ký tự: cắt bỏ ${full - 100}`, `${full} characters: cut off ${full - 100}`] : [`Dài ${full} ký tự: không phải cắt`, `${full} character${es(full)}: nothing to cut`], ["Chỉ cắt <b>sau khi đã nối xong</b>, và dấu # cũng được tính vào 100.", "Cut only <b>after joining</b>, and the # counts towards the 100."], { m: 2, k, tag: tg, cut: 1, lines: [6] });
    end([`Thẻ dài <b>${answer.length}</b> ký tự.`, `The tag has <b>${answer.length}</b> character${es(answer.length)}.`], ["Mỗi ký tự được xem vài lần: <b>O(n)</b>.", "Each character is looked at a few times: <b>O(n)</b>."], ["Bài làm đúng theo đề: hãy viết ra các <b>trường hợp biên</b> trước, như dấu cách thừa, câu rỗng, chữ hoa lẫn lộn, quá dài.", "For a do-as-told problem, list the <b>edge cases</b> first: extra spaces, no words, mixed capitals, too long."], { m: 2, k, tag: answer, good: 1 });
    return { answer, steps, S, words, out };
  },

  draw(st, g, { S, words, out }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const cutw = (w) => (w.length > 18 ? w.slice(0, 7) + "…" + w.slice(-5) : w);
    const lines = (key, s, o) => { const per = Math.floor((W - 24) / 9.6), n = Math.ceil(s.length / per); for (let i = 0; i < n; i++) g.text(key + i, W / 2, y + 12 + i * 20, s.slice(i * per, (i + 1) * per), { size: 15.5, bold: true, c: "ink", ...o }); y += n * 20 + 8; };
    note("h", ["câu gốc (· là dấu cách)", "caption (· is a space)"], { size: 13 }); lines("c", S.replace(/ /g, "·"), {}); y += 4;
    if (st.m === 1) { note("h1", ["các mảnh khi tách ở từng dấu cách", "pieces when splitting at every space"], { size: 13 }); chips("p", S.split(" ").map((w) => cutw(w) || ["rỗng", "empty"]), (v) => (Array.isArray(v) ? "red~" : "g0"), { min: S.length > 60 ? 160 : 44, size: 15 }); y += 4; }
    if (st.m === 2 && words.length) { note("h2", ["các từ", "words"], { size: 13 }); chips("w", words.map((w, i) => cutw(i <= st.k ? out[i] : w)), (v, i) => (i === st.k ? "g1!" : i < st.k ? "g2" : "g0"), { min: S.length > 60 ? 160 : 58, size: 16 }); y += 4; }
    if (st.tag) { const c = st.good ? "g2" : st.m === 1 ? "red" : "g1", per = Math.floor((W - 24) / 9.6), t = st.tag, n = Math.ceil(t.length / per); note("h3", st.m === 1 ? ["thẻ sai", "a wrong tag"] : ["thẻ", "tag"], { size: 13 }); g.box("tb", W / 2, y + n * 11 + 8, W - 8, n * 22 + 14, { t: "", c, r: 8, fill: st.done ? "solid" : "tint" }); const x0 = W / 2 - Math.min(per, t.length) * 4.6; for (let i = 0; i < n; i++) g.text("tl" + i, W / 2, y + 19 + i * 22, t.slice(i * per, (i + 1) * per), { size: 15.5, bold: true, c: st.done ? "pane" : "ink" }); y += n * 22 + 22; if (st.cut && t.length > 100) note("ct", ["bị cắt: " + t.slice(100), "cut off: " + t.slice(100)], { c: "red", bold: true, size: 14.5 }); }
    g.text("floor", 0, y, "");
  },
};
