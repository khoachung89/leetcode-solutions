const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 316, Remove Duplicate Letters. Keep a stack that wants to grow in dictionary order. A smaller letter pushes larger ones off the top, as long as each of them still has a later copy to come back with. Viewers play, pause, step or scrub, switch language, change speed and try random words from a few letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["dbcbadca"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cbacdcbc"] },
    ex1: { name: ["Không bỏ được chữ nào", "Nothing can go"], input: ["edcba"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => "abcde"[r(0, 4)]).join("")];
  },
  code: [
    ["cuối[c] = chỉ số xuất hiện cuối cùng của chữ c", "last[c] = the final index where letter c appears"],
    ["với mỗi chữ c ở chỉ số i:", "for each letter c at index i:"],
    ["    đã có trong chồng:     bỏ qua", "    already in the stack:     skip it"],
    ["    trong khi chữ trên cùng t > c và cuối[t] > i:     bỏ t ra", "    while the top letter t > c and last[t] > i:     throw t out"],
    ["    đặt c lên chồng", "    put c on the stack"],
    ["trả về chồng, đọc từ đáy lên", "return the stack from the bottom up"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, la = {}; [...s].forEach((c, i) => { la[c] = i; }); const S = [], T = []; [...s].forEach((c, i) => { const pop = []; let keep = null; if (S.includes(c)) { T.push({ i, c, sk: 1, S: [...S], pop }); return; } while (S.length && S.at(-1) > c && la[S.at(-1)] > i) pop.push(S.pop()); if (S.length && S.at(-1) > c) keep = S.at(-1); S.push(c); T.push({ i, c, S: [...S], pop, keep }); }); const answer = S.join(""), fst = [...new Set(s)].join(""), sm = n <= 14;
    push(0, ["Mỗi chữ đúng một lần, nhỏ nhất có thể", "Each letter once, as small as possible"], ["Chọn một dãy con giữ nguyên thứ tự, có <b>mọi chữ khác nhau đúng một lần</b>, và đứng sớm nhất trong từ điển.", "Pick a subsequence, order kept, holding <b>every distinct letter exactly once</b> and coming first in a dictionary."], { k: 0 });
    push(0, [`Đáp án: ${answer}`, `Answer: ${answer}`], [`${num(answer.length)} chữ khác nhau.`, `${numE(answer.length)} distinct letter${es(answer.length)}.`], { k: 0, s: [...answer] });
    push(1, ["Lấy mỗi chữ ở lần gặp đầu tiên?", "Keep each letter's first appearance?"], fst !== answer ? [`Được ${fst}: đủ chữ nhưng <b>lớn hơn ${answer}</b>. Chữ lớn đến sớm vẫn chiếm chỗ đầu.`, `That gives ${fst}: all letters, but <b>larger than ${answer}</b>. A large letter that came early keeps its front place.`] : [`Được ${fst}, lần này trúng. Nhưng nếu chữ lớn đến sớm thì nó sẽ chiếm mất chỗ đầu.`, `That gives ${fst}, right this time. But a large letter that comes early would keep the front place.`], { k: 0, s: [...fst], bad: fst !== answer });
    push(2, ["Ghi lần xuất hiện cuối của mỗi chữ", "Note each letter's last appearance"], ["Chữ nào <b>còn xuất hiện về sau</b> thì bỏ bây giờ cũng được, lát nữa lấy lại.", "A letter that <b>appears again later</b> may be thrown out now and picked up then."], { k: 0, s: [], la: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.sk ? [`${t.c}: đã có, bỏ qua`, `${t.c}: already there, skip`] : t.pop.length ? [`${t.c}: bỏ ${t.pop.join(", ")}, rồi đặt ${t.c}`, `${t.c}: throw out ${t.pop.join(", ")}, then put ${t.c}`] : [`${t.c}: đặt lên chồng`, `${t.c}: put on the stack`], t.sk ? ["Khi nó vào chồng, mọi chữ lớn hơn bỏ được đã bỏ rồi, nên chỗ cũ là tốt nhất.", "When it went in, every larger letter that could go was gone, so its old place is best."] : t.keep ? [`${t.keep} lớn hơn ${t.c}, nhưng <b>không còn ${t.keep} nào phía sau</b>, nên phải giữ.`, `${t.keep} is larger than ${t.c}, but <b>no other ${t.keep} follows</b>, so it must stay.`] : t.pop.length ? [`${t.pop.join(", ")} lớn hơn ${t.c} và <b>còn xuất hiện về sau</b>, nên nhường chỗ.`, `${t.pop.join(", ")} ${t.pop.length > 1 ? "are" : "is"} larger than ${t.c} and <b>will appear again</b>, so ${t.pop.length > 1 ? "they make" : "it makes"} way.`] : [t.S.length > 1 ? "Chữ trên cùng nhỏ hơn nó, không cần bỏ gì." : "Chồng đang trống.", t.S.length > 1 ? "The top letter is smaller, nothing to throw out." : "The stack was empty."], { k: t.i + 1, cu: t.i, s: t.S, pop: t.pop, kp: t.keep, la: 1, lines: t.sk ? [1, 2] : t.pop.length ? [1, 3, 4] : [1, 4] })); else push(2, ["Đi qua từng chữ", "Go through the letters"], [`${num(n)} chữ.`, `${numE(n)} letters.`], { k: 0, s: [...answer], lines: [1, 2, 3, 4] });
    end([`Dãy con nhỏ nhất: <b>${answer}</b>.`, `The smallest subsequence: <b>${answer}</b>.`], ["Mỗi chữ vào và ra chồng nhiều nhất một lần mỗi lần gặp: <b>O(n)</b>.", "Each letter goes in and out at most once per appearance: <b>O(n)</b>."], ["Muốn nhỏ nhất theo từ điển? <b>Bỏ chữ lớn ở cuối</b> khi còn lấy lại được.", "Want the smallest in a dictionary? <b>Drop larger letters at the end</b> while they can still be had later."], { k: sm ? n : 0, s: [...answer], la: 1 });
    return { answer, steps, ch: sm ? [...s] : [], la, sm, answer };
  },

  draw(st, g, { ch, la, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (sm) { cells("ch", ch, (c, i) => (st.cu === i ? "g1!" : i < st.k ? "soft" : "")); if (st.la) { const u = Object.keys(la).sort(); chips("la", u.map((c) => g.t([`cuối[${c}] = `, `last[${c}] = `]) + la[c]), (v, i) => (st.pop && st.pop.includes(u[i]) ? "g2!" : st.kp === u[i] ? "red!" : la[u[i]] >= st.k ? "g0" : "soft"), { size: 12.5, h: 25 }); y += 4; } } else note("bb", ["(chuỗi dài, chỉ vẽ kết quả)", "(long string, only the result is drawn)"]);
    if (st.s) { note("sl", st.bad ? ["lần gặp đầu tiên của mỗi chữ", "first appearance of each letter"] : ["chồng (đáy ở bên trái)", "stack (bottom on the left)"], { size: 13, bold: true, c: st.bad ? "red" : "g2" }); const p = st.pop || [], u = Math.min(42, (W - 12) / Math.max(5, st.s.length + p.length + (p.length ? 0.6 : 0))), tot = st.s.length + (p.length ? p.length + 0.6 : 0), x0 = W / 2 - (tot * u) / 2, cy = y + 20; if (!st.s.length) g.box("em", W / 2, cy, 40, 36, { r: 7, c: "line", fill: "pane", dash: true }); st.s.forEach((c, i) => g.box("s" + c, x0 + (i + 0.5) * u, cy, u - 4, 36, { t: c, size: Math.max(11, Math.min(19, u * 0.6)), bold: true, r: 7, c: st.bad ? "red" : st.kp === c ? "red" : "g2", fill: "tint", on: st.cu != null && ch[st.cu] === c })); p.forEach((c, i) => g.box("s" + c, x0 + (st.s.length + 0.6 + i + 0.5) * u, cy, u - 4, 36, { t: c, size: Math.max(11, Math.min(19, u * 0.6)), r: 7, c: "red", fill: "pane", dash: true })); y = cy + 26; if (p.length) note("pp", ["nét đứt: vừa bỏ ra", "dashed: just thrown out"], { size: 12.5, c: "red" }); }
    if (st.done) ans([answer, answer]);
    g.text("floor", 0, y, "");
  },
};
