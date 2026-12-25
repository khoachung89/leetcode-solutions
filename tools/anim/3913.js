const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3913, Sort Vowels by Frequency. Copies of one vowel end up together, so sort only the five vowels by (count, first place), write each one out count times, and pour that into the vowel slots. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["banoeoae"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leetcode"] },
    ex1: { name: ["Chỉ có phụ âm", "Consonants only"], input: ["xyz"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 12), () => "aeiouaeobct"[r(0, 10)]).join("")];
  },
  code: [
    ["lần[v] = số lần của nguyên âm v,   đầu[v] = vị trí đầu tiên", "count[v] = how often vowel v appears,   first[v] = its first place"],
    ["thứ_tự = các nguyên âm, xếp theo (lần giảm dần, đầu tăng dần)", "order = the vowels, sorted by (count down, first up)"],
    ["dãy = mỗi v trong thứ_tự, lặp lần[v] lần", "fill = each v in order, repeated count[v] times"],
    ["đi qua s:  gặp nguyên âm thì thay bằng ký tự kế tiếp của dãy", "walk s:  replace each vowel by the next letter of fill"],
    ["return s", "return s"],
  ],

  record([S]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const isV = (c) => "aeiou".includes(c), C = {}, F = {}; [...S].forEach((c, i) => { if (isV(c)) { C[c] = (C[c] || 0) + 1; F[c] ??= i; } });
    const seen = Object.keys(C).sort((a, b) => F[a] - F[b]), order = [...seen].sort((a, b) => C[b] - C[a] || F[a] - F[b]), fill = order.map((v) => v.repeat(C[v])).join(""), slots = [...S].map((c, i) => (isV(c) ? i : -1)).filter((i) => i >= 0), out = [...S]; slots.forEach((p, j) => (out[p] = fill[j])); const answer = out.join(""), tie = order.find((v, i) => i && C[order[i - 1]] === C[v]);
    push(0, ["Chỉ viết lại các nguyên âm", "Rewrite only the vowels"], ["Phụ âm <b>đứng yên</b>. Các nguyên âm được xếp lại: loại xuất hiện nhiều nhất đứng trước.", "Consonants <b>stay put</b>. The vowels are rearranged: the most frequent one comes first."], {});
    push(0, ["Hòa thì xem ai tới trước", "Ties go to whoever came first"], [`Hai nguyên âm cùng số lần: cái <b>xuất hiện sớm hơn</b> đứng trước. Kết quả: <b>${answer}</b>.`, `Two vowels with equal counts: the one <b>seen earlier</b> goes first. Result: <b>${answer}</b>.`], { res: true });
    push(1, ["Xếp theo bảng chữ cái?", "Sort alphabetically?"], ["Không. Xếp theo <b>số lần</b>, và khi hòa thì theo <b>vị trí đầu tiên</b>, không theo a, e, i, o, u.", "No. Sort by <b>count</b>, and on a tie by <b>first place</b>, not a, e, i, o, u."], {});
    push(1, ["Sắp xếp mọi nguyên âm?", "Sort every single vowel?"], ["Được, nhưng thừa: các bản sao của một nguyên âm <b>luôn đứng liền nhau</b>. Chỉ cần xếp tối đa 5 chữ.", "It works, but copies of one vowel <b>always end up together</b>. Sorting at most 5 letters is enough."], {});
    if (!seen.length) push(2, ["Không có nguyên âm nào", "There are no vowels"], ["Không có gì để viết lại, <b>giữ nguyên chuỗi</b>.", "Nothing to rewrite: <b>keep the string</b>."], { lines: [0] });
    else {
    push(2, ["Đếm từng nguyên âm", "Count each vowel"], [`Có ${slots.length} vị trí nguyên âm, ${seen.length} loại. Ghi thêm <b>vị trí đầu tiên</b> của mỗi loại.`, `There ${slots.length === 1 ? "is 1 vowel slot" : `are ${slots.length} vowel slots`} and ${seen.length} kind${es(seen.length)}. Note the <b>first place</b> of each.`], { tab: seen, lines: [0] });
    push(2, ["Xếp các loại nguyên âm", "Sort the kinds of vowel"], tie ? [`Thứ tự: <b>${order.join(", ")}</b>. ${order[order.indexOf(tie) - 1]} và ${tie} hòa nhau, ${order[order.indexOf(tie) - 1]} xuất hiện trước.`, `Order: <b>${order.join(", ")}</b>. ${order[order.indexOf(tie) - 1]} and ${tie} tie; ${order[order.indexOf(tie) - 1]} came first.`] : [`Thứ tự: <b>${order.join(", ")}</b>, nhiều lần đứng trước.`, `Order: <b>${order.join(", ")}</b>, highest count first.`], { tab: order, lines: [1] });
    push(2, ["Viết ra đủ số lần", "Write each one out"], [`Dãy để đổ vào: <b>${fill}</b>.`, `The letters to pour in: <b>${fill}</b>.`], { tab: order, fill: 0, lines: [2] });
    slots.slice(0, 9).forEach((p, j) => push(2, [`Vị trí ${p} nhận ${fill[j]}`, `Place ${p} gets ${fill[j]}`], S[p] === fill[j] ? [`Ở đây vốn đã là ${fill[j]}, <b>không đổi</b>.`, `It was ${fill[j]} already: <b>no change</b>.`] : [`Chữ ${S[p]} được thay bằng <b>${fill[j]}</b>.`, `The letter ${S[p]} becomes <b>${fill[j]}</b>.`], { tab: order, fill: j + 1, lines: [3] }));
    }
    end([`Kết quả: <b>${answer}</b>.`, `Result: <b>${answer}</b>.`], ["Hai lượt đi qua chuỗi; phần sắp xếp chỉ có <b>5 chữ</b>.", "Two passes over the string; the sort handles only <b>5 letters</b>."], ["Ít giá trị khác nhau? <b>Đếm rồi viết lại</b>, khỏi sắp từng phần tử.", "Few distinct values? <b>Count and write out</b> instead of sorting every item."], { tab: seen.length ? order : null, fill: slots.length, lines: [4] });
    return { answer, steps, S, slots, fill, C, F, out };
  },

  draw(st, g, { S, slots, fill, C, F, out, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const col = { a: "g0", e: "g1", i: "g2", o: "g3", u: "g4" }, L = (v) => col[v] || "";
    note("sn", ["chuỗi s", "the string s"], { size: 13 }); cells("s", [...S], (v, i) => L(v) + (st.fill > 0 && !st.done && i === slots[st.fill - 1] ? "!" : ""), { max: 40, h: 34 });
    if (st.tab) { note("tn", ["nguyên âm: số lần, vị trí đầu", "vowel: count, first place"], { size: 13 }); chips("t", st.tab.map((v) => `${v}: ${C[v]}, ${F[v]}`), (v) => L(v[0]), { size: 14 }); }
    if (st.fill != null && fill) { note("fn", ["dãy để đổ vào", "letters to pour in"], { size: 13 }); cells("f", [...fill], (v, j) => L(v) + (j < st.fill ? (st.done ? "" : j === st.fill - 1 ? "!" : "-") : ""), { max: 40, h: 34, idx: false }); }
    if (st.fill > 0 || st.res) { const f = st.res ? slots.length : st.fill; note("on", ["kết quả", "result"], { size: 13 }); cells("o", out.map((c, i) => { const j = slots.indexOf(i); return j < 0 || j < f ? c : "·"; }), (v, i) => L(v) + (f && !st.done && !st.res && i === slots[f - 1] ? "!" : ""), { max: 40, h: 34, idx: false }); }
    if (st.done) ans([answer, answer]);
    g.text("floor", 0, y, "");
  },
};
