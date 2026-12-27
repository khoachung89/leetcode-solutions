const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1805, Number of Different Integers in a String. Two digit runs are the same number exactly when they match after their leading zeros are removed, so strip each run and collect the strings in a set, with no conversion to an integer. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 2 to 4 digit runs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["x007y7z70a07b"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["a123bc34d8ef34"] },
    ex1: { name: ["Toàn số 0", "Nothing but zeros"], input: ["0a00b000"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = arr(r(2, 4), () => "0".repeat(r(0, 2)) + [r(0, 9), r(0, 9), r(10, 40)][r(0, 2)]); let s = ["", "k"][r(0, 1)]; L.forEach((v, i) => { s += (i ? "abcdefg"[r(0, 6)] : "") + v; }); return [s.slice(0, 14)];
  },
  code: [
    "seen, i, n = set(), 0, len(word)",
    "while i < n:",
    "    if not word[i].isdigit(): i += 1; continue",
    "    j = i",
    "    while j < n and word[j].isdigit(): j += 1",
    "    while i < j - 1 and word[i] == \"0\": i += 1",
    "    seen.add(word[i:j])",
    "    i = j",
    "return len(seen)",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = [], set = []; let i = 0;
    while (i < n) { if (!/\d/.test(s[i])) { i++; continue; } let j = i; const a = i; while (j < n && /\d/.test(s[j])) j++; while (i < j - 1 && s[i] === "0") i++; const v = s.slice(i, j), dup = set.includes(v), was = [...set]; if (!dup) set.push(v); S.push({ a, z: i, b: j, raw: s.slice(a, j), v, dup, was, set: [...set] }); i = j; }
    const answer = set.length, runs = s.match(/\d+/g) || [], plain = new Set(runs.map((x) => String(BigInt(x)))).size; if (answer !== plain) throw new Error("recorded run differs from exact integers");
    const raws = [...new Set(runs)], same = raws.map((x) => raws.filter((w) => BigInt(w) === BigInt(x))).find((L) => L.length > 1), cut = (x) => (x.length > 12 ? x.slice(0, 11) + "…" : x), list = (L) => L.slice(0, 5).map(cut).join(", ") + (L.length > 5 ? ", …" : ""), fin = { set, all: 1 };
    push(0, ["Có bao nhiêu số khác nhau?", "How many different numbers?"], ["Mỗi dãy chữ số liền nhau là một số nguyên. <b>Số 0 ở đầu không tính</b>: 007 và 7 là cùng một số.", "Each unbroken run of digits is one integer. <b>Leading zeros do not count</b>: 007 and 7 are the same number."]);
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], answer ? [answer === 1 ? `Chỉ có một số: <b>${list(set)}</b>.` : `Các số khác nhau là <b>${list(set)}</b>.`, answer === 1 ? `There is just one number: <b>${list(set)}</b>.` : `The different numbers are <b>${list(set)}</b>.`] : ["Trong chuỗi không có chữ số nào.", "The string has no digits at all."], { ...fin, show: 1 });
    push(1, ["So thẳng các dãy chữ số?", "Compare the runs as they are?"], same ? [`Để nguyên thì có ${raws.length} dãy khác nhau: ${list(raws)}. Nhưng <b>${list(same)}</b> là cùng một số, nên đáp án phải là ${answer}. Cách này <b>sai</b>.`, `Left as they are, there are ${raws.length} different runs: ${list(raws)}. But <b>${list(same)}</b> are one and the same number, so the answer must be ${answer}. This is <b>wrong</b>.`] : ["Ở ví dụ này thì vẫn đúng. Nhưng gặp <b>01 và 1</b> thì cách này đếm thành hai số, trong khi chỉ là một.", "It works on this example. But with <b>01 and 1</b> it would count two numbers where there is only one."], { raw: 1 });
    push(1, ["Gọt số 0 ở đầu rồi so chuỗi", "Trim leading zeros, then compare strings"], ["Đổi hẳn sang số nguyên cũng được, nhưng một dãy có thể dài tới <b>1.000 chữ số</b>, tràn số 64 bit. Gọt số 0 đầu, <b>chừa lại ít nhất một chữ số</b>, là so được ngay.", "Converting to integers would also work, but a run may have <b>1,000 digits</b> and overflow 64 bits. Trim the leading zeros, <b>always leaving one digit</b>, and strings can be compared."], { zero: 1 });
    push(2, ["Bắt đầu với tập hợp rỗng", "Start with an empty set"], ["Đọc từ trái sang phải, bỏ qua chữ cái.", "Read from left to right and skip the letters."], { set: [], upto: 0, lines: [0] });
    S.forEach((q) => { const z = q.z - q.a;
    push(2, [`Gặp dãy ${cut(q.raw)}`, `A run: ${cut(q.raw)}`], z ? [`Có <b>${z}</b> số 0 thừa ở đầu.` + (q.v === "0" ? " Chữ số cuối phải giữ lại." : ""), `It has <b>${z}</b> extra zero${es(z)} in front.` + (q.v === "0" ? " The last digit has to stay." : "")] : [q.v === "0" ? "Chỉ có một chữ số 0, phải giữ lại." : "Không có số 0 nào ở đầu, giữ nguyên.", q.v === "0" ? "It is a single 0, which has to stay." : "No zero in front, so it stays as it is."], { a: q.a, z: q.z, b: q.b, upto: q.b, set: q.was, lines: [1, 3, 4, 5] });
    push(2, q.dup ? [`${cut(q.v)} đã có trong tập hợp`, `${cut(q.v)} is already in the set`] : [`Thêm ${cut(q.v)} vào tập hợp`, `Put ${cut(q.v)} into the set`], q.dup ? [`Không thêm gì, vẫn có ${q.set.length} số.`, `Nothing is added, still ${q.set.length} number${es(q.set.length)}.`] : [`Bây giờ có <b>${q.set.length}</b> số khác nhau.`, `Now there ${q.set.length === 1 ? "is" : "are"} <b>${q.set.length}</b> different number${es(q.set.length)}.`], { a: q.a, z: q.z, b: q.b, upto: q.b, set: q.set, hit: q.v, dup: q.dup, lines: [6, 7] }); });
    if (!S.length) push(2, ["Đọc hết mà không gặp chữ số", "No digit all the way through"], ["Tập hợp vẫn rỗng.", "The set stays empty."], { set: [], upto: n, lines: [1, 2] });
    end([`Tập hợp có <b>${answer}</b> số.`, `The set holds <b>${answer}</b> number${es(answer)}.`], ["Mỗi ký tự được đọc vài lần: <b>O(n)</b>. Tập hợp chứa tối đa n ký tự.", "Each character is read a few times: <b>O(n)</b>. The set holds at most n characters."], ["Một thứ có nhiều cách viết thì đưa về <b>một dạng chuẩn</b> trước, rồi mới bỏ vào tập hợp để so.", "When one thing can be written in several ways, bring it to <b>one standard form</b> first, then compare with a set."], { ...fin, lines: [8] });
    return { answer, steps, s };
  },

  draw(st, g, { s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const C = [...s], D = C.map((c) => c >= "0" && c <= "9"), lead = C.map((c, i) => { let a = i, b = i; if (!D[i]) return false; while (a && D[a - 1]) a--; while (b + 1 < C.length && D[b + 1]) b++; return i < b && !/[1-9]/.test(s.slice(a, i + 1)); });
    cells("c", C, (v, i) => { if (!D[i]) return "line-"; if (st.a !== undefined && i >= st.a && i < st.b) return i < st.z ? "red~" : "g1#"; if ((st.zero || st.all || i < st.upto) && lead[i]) return "red~"; return st.upto !== undefined && i >= st.upto ? "line" : "g0"; }, { idx: false });
    if (st.raw) { note("rw", ["các dãy để nguyên", "the runs as they are"], { size: 13 }); chips("rr", [...new Set(s.match(/\d+/g) || [])], () => "red"); }
    if (st.a !== undefined || st.zero || st.all) note("lg", ["đỏ: số 0 thừa ở đầu", "red: extra zeros in front"], { size: 13 });
    if (st.set) { y += 6; note("sl", ["tập hợp các số", "the set of numbers"], { size: 13 }); if (st.set.length) chips("s", st.set, (v) => (v === st.hit ? (st.dup ? "g1!" : "g2#") : "g2"), { h: 34, size: 17, min: 40 }); else { note("em", ["(rỗng)", "(empty)"], { size: 15 }); y += 14; } }
    if (st.done || st.show) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
