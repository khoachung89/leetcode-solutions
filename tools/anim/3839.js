const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3839, Number of Prefix Connected Groups. Sharing the first k letters splits the words into classes, one per prefix. So cut each word to its prefix, count in a hash map, and count the prefixes met at least twice. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["stone", "stop", "sun", "store", "sunny", "st", "tree"], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["apple", "apply", "banana", "bandit"], 2] },
    ex1: { name: ["Các từ quá ngắn", "Words too short"], input: [["ab", "ab", "ab"], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = () => arr(r(1, 5), () => "ab"[r(0, 1)]).join(""); return [arr(r(1, 7), w), r(1, 3)];
  },
  code: [
    ["đếm = bảng băm rỗng", "count = empty hash map"],
    ["với mỗi từ w dài ít nhất k:", "for each word w of length at least k:"],
    ["    đếm[k chữ đầu của w] += 1", "    count[first k letters of w] += 1"],
    ["return số khóa có đếm ≥ 2", "return the number of keys with count ≥ 2"],
  ],

  record([W0, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = new Map(), log = []; W0.forEach((w, i) => { const p = w.length >= k ? w.slice(0, k) : null; if (p) M.set(p, (M.get(p) || 0) + 1); if (i < 9) log.push({ i, w, p, c: p ? M.get(p) : 0, M: [...M].slice(0, 9) }); }); const answer = [...M.values()].filter((c) => c > 1).length, P = [...M.keys()], big = [...M].filter((e) => e[1] > 1);
    push(0, [`Cùng ${k} chữ đầu là một nhóm`, `The same first ${k} letter${es(k)} make a group`], [`Từ <b>ngắn hơn ${k}</b> chữ không tham gia. Từ trùng nhau vẫn tính riêng.`, `Words <b>shorter than ${k}</b> do not take part. Equal words still count separately.`], {});
    push(0, [`Có ${answer} nhóm từ hai từ trở lên`, `${answer} group${es(answer)} with two or more words`], big.length ? [`Các phần đầu chung: <b>${big.slice(0, 5).map((e) => e[0]).join(", ")}</b>.`, `Shared beginnings: <b>${big.slice(0, 5).map((e) => e[0]).join(", ")}</b>.`] : ["Không phần đầu nào xuất hiện hai lần.", "No beginning appears twice."], { k: 99 });
    push(1, ["So từng đôi rồi tìm nhóm?", "Compare all pairs, then group?"], ["5000 từ là 12,5 triệu cặp, mỗi cặp so tới 100 chữ: <b>hơn 1 tỉ</b> bước.", "5000 words make 12.5 million pairs, each up to 100 letters: <b>over 1 billion</b> steps."], {});
    push(1, ["Một từ có thể ở hai nhóm?", "Can a word be in two groups?"], ["Không. Mỗi từ chỉ có <b>một phần đầu dài k</b>, nên các nhóm tách rời nhau.", "No. Each word has just <b>one beginning of length k</b>, so groups never overlap."], {});
    push(2, ["Phần đầu là chìa khóa", "The beginning is the key"], [`Cắt ${k} chữ đầu của mỗi từ rồi <b>đếm trong bảng băm</b>.`, `Cut the first ${k} letter${es(k)} of each word and <b>count them in a hash map</b>.`], { k: 0, M: [], lines: [0] });
    log.forEach((l) => push(2, l.p ? [`${l.w}: khóa ${l.p}`, `${l.w}: key ${l.p}`] : [`${l.w}: quá ngắn`, `${l.w}: too short`], l.p ? (l.c === 1 ? [`Khóa mới, đếm là <b>1</b>.`, `A new key with count <b>1</b>.`] : [`Đã gặp rồi, đếm lên <b>${l.c}</b>.${l.c === 2 ? " Thành một nhóm!" : ""}`, `Seen before: the count is now <b>${l.c}</b>.${l.c === 2 ? " A group is born!" : ""}`]) : [`Chỉ có ${l.w.length} chữ, <b>bỏ qua</b>.`, `Only ${l.w.length} letter${es(l.w.length)}: <b>skip it</b>.`], { k: l.i + 1, at: l.i, M: l.M, p: l.p, lines: l.p ? [1, 2] : [1] }));
    end([`Có <b>${answer}</b> nhóm.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> group${es(answer)}.`], ["Chỉ đọc k chữ đầu của mỗi từ: <b>O(n · k)</b>.", "Only the first k letters of each word are read: <b>O(n · k)</b>."], ["\"Giống nhau ở điểm nào đó\" là chia nhóm. Hãy tìm <b>chìa khóa</b> của nhóm rồi đếm.", "\"Alike in some way\" means classes. Find the <b>key</b> of each class and count."], { k: 99, M: [...M].slice(0, 9), lines: [3] });
    return { answer, steps, W0, k, P };
  },

  draw(st, g, { W0, k, P, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const pal = ["g0", "g2", "g3", "g1", "g4"], K = (p) => pal[P.indexOf(p) % 5], L = Math.min(9, Math.max(...W0.map((w) => w.length))), kd = k; chips("k", [`k = ${kd}`], () => "");
    table("t", W0.map((w) => Array.from({ length: L }, (_, j) => w[j] ?? null)), (v, i, j) => { const w = W0[i], ok = w.length >= kd, on = i < st.k; if (i === st.at && !ok) return "red!"; if (on && !ok) return "-"; if (on && j < kd) return K(w.slice(0, kd)) + (i === st.at ? "!" : ""); return on && i !== st.at ? "-" : ""; }, { max: 38, h: 26, size: 15 });
    if (st.M) { note("mn", ["bảng đếm", "the counts"], { size: 13 }); chips("m", st.M.length ? st.M.map((e) => `${e[0]}: ${e[1]}`) : [["trống", "empty"]], (v, i) => (!st.M.length ? "-" : st.done && st.M[i][1] < 2 ? "-" : K(st.M[i][0]) + (st.M[i][0] === st.p || (st.done && st.M[i][1] > 1) ? "!" : "")), { size: 14 }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
