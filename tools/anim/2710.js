const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2710, Remove Trailing Zeros From a String. Only the tail of the string can change, so walk back from the end while the digit is 0, stop at the first other digit and cut there. No conversion to a number is needed. Viewers play, pause, step or scrub, switch language, change speed and try random digit strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1020300"] },
    ex1: { name: ["Không có số 0 ở cuối", "No zero at the end"], input: ["10203"] },
    ex2: { name: ["Chỉ còn lại một chữ số", "Only one digit is left"], input: ["1000000"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(0, 4), m = r(1, 5), a = arr(m, (i) => (i && r(0, 2) === 0 ? 0 : r(1, 9))); return [a.join("") + "0".repeat(k)];
  },
  code: [
    "end = len(num)",
    "while end > 0 and num[end - 1] == \"0\":",
    "    end -= 1",
    "return num[:end]",
  ],

  record([S]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, D = [...S]; let e = n; while (e > 0 && D[e - 1] === "0") e--; const answer = S.slice(0, e), cut = n - e, all = S.replaceAll("0", "");
    if (answer !== S.replace(/0+$/, "")) throw new Error("recorded run differs from the pattern");
    const zs = (k) => `${k} zero${es(k)}`;
    push(0, ["Xóa các số 0 ở cuối", "Remove the zeros at the end"], ["Cho một số nguyên dương viết dưới dạng <b>chuỗi</b>. Trả về chuỗi đó sau khi bỏ hết các số 0 <b>ở cuối</b>.", "A positive integer is given as a <b>string</b>. Return it without the zeros <b>at its end</b>."], { e: n });
    push(0, [`Kết quả: "${answer}"`, `The result: "${answer}"`], cut ? [`Bỏ ${cut} số 0 ở cuối. Mọi chữ số còn lại giữ nguyên.`, `${zs(cut)} at the end ${cut === 1 ? "goes" : "go"} away. Every other digit stays.`] : ["Chữ số cuối khác 0, nên không bỏ gì cả.", "The last digit is not 0, so nothing goes away."], { e, show: 1 });
    push(1, ["Xóa mọi số 0 thì sao?", "What about deleting every zero?"], all !== answer ? [`Còn lại "<b>${all}</b>": sai. Số 0 <b>nằm giữa</b> là một phần của số, phải giữ.`, `That leaves "<b>${all}</b>": wrong. A zero <b>in the middle</b> is part of the number and must stay.`] : [`Ở đây ra "${all}", chỉ đúng do <b>may mắn</b>. Với "10203" cách này cho "123": sai.`, `Here it gives "${all}", right only by <b>luck</b>. For "10203" it would give "123": wrong.`], { e: n, naive: 1 });
    push(1, ["Cũng không cần đổi sang số", "No need to turn it into a number"], ["Chuỗi có thể dài <b>1.000 chữ số</b>, tràn kiểu số thông thường. Mà ta chỉ cần nhìn <b>phần đuôi</b>.", "The string may have <b>1,000 digits</b>, too many for an ordinary number type. And only <b>the tail</b> matters."], { e: n });
    push(2, ["Đặt mốc cắt ở cuối chuỗi", "Put the cut mark at the very end"], [`end = ${n}: lúc này giữ cả ${n} chữ số.`, `end = ${n}: for now ${n === 1 ? "the only digit is" : `all ${n} digits are`} kept.`], { e: n, mark: 1, lines: [0] });
    for (let q = n; q > e; q--) push(2, ["Gặp số 0: lùi mốc cắt", "A zero: move the mark back"], [`num[${q - 1}] = "0", nên end = ${q - 1}.`, `num[${q - 1}] = "0", so end = ${q - 1}.`], { e: q - 1, i: q - 1, mark: 1, lines: [1, 2] });
    push(2, [`Gặp ${D[e - 1]}: dừng`, `Digit ${D[e - 1]}: stop`], [`num[${e - 1}] = "${D[e - 1]}" khác 0. ${e > 1 ? "Các chữ số phía trước <b>không cần xem nữa</b>." : "Phải giữ chữ số này."}`, `num[${e - 1}] = "${D[e - 1]}" is not 0. ${e > 1 ? "What comes before it <b>needs no look at all</b>." : "This digit stays."}`], { e, i: e - 1, mark: 1, lines: [1] });
    push(2, ["Cắt tại mốc", "Cut at the mark"], [`Lấy ${e} chữ số đầu: "<b>${answer}</b>".`, `Take the first ${e === 1 ? "digit" : e + " digits"}: "<b>${answer}</b>".`], { e, show: 1, mark: 1, lines: [3] });
    end([`Chuỗi còn lại: "<b>${answer}</b>".`, `The string that remains: "<b>${answer}</b>".`], ["Mỗi chữ số xem nhiều nhất một lần: <b>O(n)</b> thời gian.", "Each digit is read at most once: <b>O(n)</b> time."], ["Chỉ đuôi chuỗi bị ảnh hưởng? <b>Đi lùi từ cuối</b> và dừng ở ký tự đầu tiên phải giữ.", "Does only the tail change? <b>Walk back from the end</b> and stop at the first character to keep."], { e, show: 1 });
    return { answer, steps, D, n, all };
  },

  draw(st, g, { D, n, all, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 24;
    const R = cells("d", D, (v, i) => (st.naive ? (v === "0" ? "red~" : "g0") : i === st.i ? (v === "0" ? "red#" : "g2#") : i >= st.e ? "red~-" : st.show ? "g2#" : "g0"), { max: 48, h: 40 });
    if (st.mark) { const x = R.X(0) + (st.e - .5) * R.c; g.line("cut", x, R.y - 27, x, R.y + 25, { c: "g1", w: 3.4, layer: 2 }); g.text("cutt", Math.min(W - 30, x), R.y - 36, "end = " + st.e, { size: 13.5, bold: true, c: "g1" }); }
    y += 4;
    if (st.naive) { const ok = all === answer; note("nv", [`xóa mọi số 0 → "${all}"`, `delete every zero → "${all}"`], { size: 15, bold: true, c: ok ? "ink" : "red" }); note("rt", [`phải là "${answer}"`, `it should be "${answer}"`], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans(`"${answer}"`);
    g.text("floor", 0, y, "");
  },
};
