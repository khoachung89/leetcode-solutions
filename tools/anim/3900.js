const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3900, Longest Balanced Substring After One Swap. A swap can only change a window's balance by 2, so accept windows with balance 0, or ±2 when the missing bit still exists outside; that last condition becomes a length limit. Viewers play, pause, step or scrub, switch language, change speed and try random bits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1100001"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["100001"] },
    ex1: { name: ["Không thể cân bằng", "Cannot be balanced"], input: ["111"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 12), () => "01"[r(0, 1)]).join("")];
  },
  code: [
    ["cao[i] = (số 1) − (số 0) trong i ký tự đầu", "h[i] = (number of 1s) − (number of 0s) in the first i characters"],
    ["với mỗi điểm cuối r, tìm l sớm nhất sao cho:", "for each end r, find the earliest l with:"],
    ["    cao[l] = cao[r]                                       (đã cân bằng)", "    h[l] = h[r]                                       (already balanced)"],
    ["    cao[l] = cao[r] − 2   và   r − l ≤ 2 · (tổng số 0)       (thừa một số 1)", "    h[l] = h[r] − 2   and   r − l ≤ 2 · (all 0s)       (one 1 too many)"],
    ["    cao[l] = cao[r] + 2   và   r − l ≤ 2 · (tổng số 1)       (thừa một số 0)", "    h[l] = h[r] + 2   and   r − l ≤ 2 · (all 1s)       (one 0 too many)"],
    ["    tốt nhất = max(tốt nhất, r − l)", "    best = max(best, r − l)"],
    ["return tốt nhất", "return best"],
  ],

  record([S]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, O = [...S].filter((c) => c === "1").length, Z = n - O, H = [0]; for (const c of S) H.push(H.at(-1) + (c === "1" ? 1 : -1)); let best = 0, over = null; const log = [];
    for (let e = 1; e <= n; e++) { let hit = null; for (const [d, lim] of [[0, n], [2, 2 * Z], [-2, 2 * O]]) for (let l = 0; l < e; l++) if (H[l] === H[e] - d) { if (e - l > lim) { if (!over || e - l > over.r - over.l) over = { l, r: e, d, lim }; continue; } if (e - l > best) { best = e - l; hit = { l, r: e, d }; } break; } if (hit) { if (hit.d) { const c = hit.d > 0 ? "1" : "0"; hit.x = [...S].findIndex((v, i) => i >= hit.l && i < hit.r && v === c); hit.y = [...S].findIndex((v, i) => (i < hit.l || i >= hit.r) && v !== c); if (hit.y > hit.r - 1) for (let i = hit.r - 1; i >= hit.l; i--) if (S[i] === c) { hit.x = i; break; } } log.push(hit); } }
    const answer = best, w = log.at(-1) || null, sw = (h) => { const a = [...S]; if (h && h.d) [a[h.x], a[h.y]] = [a[h.y], a[h.x]]; return a.join(""); };
    push(0, ["Đổi chỗ hai ký tự, một lần", "Swap two characters, once"], ["Sau đó chọn một đoạn liền nhau có <b>số bit 0 bằng số bit 1</b>, càng dài càng tốt.", "Then pick a contiguous part with <b>as many 0s as 1s</b>, as long as possible."], {});
    push(0, answer ? [`Dài nhất là ${answer}`, `The longest is ${answer}`] : ["Không có đoạn nào", "No such part"], w ? (w.d ? [`Đổi vị trí ${w.x} với vị trí ${w.y}, rồi lấy đoạn từ ${w.l} tới ${w.r - 1}.`, `Swap places ${w.x} and ${w.y}, then take places ${w.l} to ${w.r - 1}.`] : [`Lấy đoạn từ ${w.l} tới ${w.r - 1}, <b>không cần đổi</b>.`, `Take places ${w.l} to ${w.r - 1}; <b>no swap needed</b>.`]) : ["Chỉ có một loại ký tự, đáp án là <b>0</b>.", "There is only one kind of character: the answer is <b>0</b>."], { win: w, aft: true });
    push(1, ["Thử mọi cách đổi chỗ?", "Try every swap?"], ["100.000 ký tự có khoảng <b>5 tỉ</b> cặp để đổi, mỗi cặp lại phải tìm đoạn dài nhất.", "100,000 characters give about <b>5 billion</b> pairs, each needing a full search."], {});
    push(1, ["Lệch 2 là luôn sửa được?", "Can an excess of 2 always be fixed?"], over ? [`Đoạn ${over.l}..${over.r - 1} thừa số ${over.d > 0 ? 1 : 0}, nhưng <b>bên ngoài không còn số ${over.d > 0 ? 0 : 1}</b> để đổi vào.`, `Places ${over.l}..${over.r - 1} have too many ${over.d > 0 ? 1 : 0}s, but <b>no ${over.d > 0 ? 0 : 1} is left outside</b> to bring in.`] : ["Chỉ khi <b>bên ngoài đoạn còn ký tự cần</b> để đổi vào.", "Only if <b>the missing character still exists outside</b> the part."], over ? { win: { l: over.l, r: over.r, d: 0 }, bad: true } : {});
    push(2, ["Vẽ đường lên xuống", "Draw a path up and down"], ["Gặp 1 thì lên, gặp 0 thì xuống. Hai điểm <b>cùng độ cao</b> kẹp một đoạn cân bằng.", "A 1 goes up, a 0 goes down. Two points at <b>the same height</b> enclose a balanced part."], { plot: true, lines: [0] });
    push(2, ["Một lần đổi làm lệch đúng 2", "One swap shifts the balance by 2"], ["Đưa một ký tự ra và một ký tự khác vào. Vậy chênh độ cao <b>0, +2 hoặc −2</b> đều có thể dùng.", "One character goes out, another comes in. So a height gap of <b>0, +2 or −2</b> may work."], { plot: true, lines: [1, 2, 3, 4] });
    push(2, ["Điều kiện biến thành độ dài", "The condition becomes a length"], [`Có ${Z} số 0 và ${O} số 1. Đoạn thừa số 1 dài tối đa <b>${2 * Z}</b>, đoạn thừa số 0 dài tối đa <b>${2 * O}</b>.`, `There ${Z === 1 ? "is" : "are"} ${Z} zero${Z === 1 ? "" : "s"} and ${O} one${es(O)}. With extra 1s the part may be at most <b>${2 * Z}</b> long, with extra 0s at most <b>${2 * O}</b>.`], { plot: true, lines: [3, 4] });
    log.slice(-6).forEach((h) => push(2, [`Đoạn ${h.l}..${h.r - 1}: dài ${h.r - h.l}`, `Places ${h.l}..${h.r - 1}: length ${h.r - h.l}`], h.d ? [`Chênh ${h.d > 0 ? "+2" : "−2"}: thừa một số ${h.d > 0 ? 1 : 0}. Đổi vị trí ${h.x} với <b>vị trí ${h.y} ở ngoài</b> là cân bằng.`, `Gap ${h.d > 0 ? "+2" : "−2"}: one ${h.d > 0 ? 1 : 0} too many. Swap place ${h.x} with <b>place ${h.y} outside</b> and it balances.`] : ["Hai đầu <b>cùng độ cao</b>, không cần đổi.", "Both ends are at <b>the same height</b>; no swap needed."], { plot: true, win: h, best: h.r - h.l, lines: [h.d > 0 ? 3 : h.d ? 4 : 2, 5] }));
    if (!log.length) push(2, ["Không đoạn nào dùng được", "No part works"], [`Chỉ có số ${S[0]}, bên ngoài <b>không có gì để đổi vào</b>.`, `There are only ${S[0]}s, so <b>nothing can be brought in</b>.`], { plot: true, best: 0, lines: [1] });
    end([`Dài nhất là <b>${answer}</b>.`, `The longest is <b>${answer}</b>.`], ["Lưu các vị trí của từng độ cao, mỗi điểm cuối chỉ <b>ba lần tìm nhị phân</b>.", "Store the places of each height; each end needs only <b>three binary searches</b>."], ["Được sửa một lần? Hỏi xem một lần sửa <b>đổi được đại lượng nào, bao nhiêu</b>.", "One edit allowed? Ask <b>which quantity it changes, and by how much</b>."], { plot: true, win: w, aft: true, best: answer, lines: [6] });
    return { answer, steps, S, H, n, sw: Object.fromEntries(log.filter((h) => h.d).map((h) => [`${h.x},${h.y}`, sw(h)])) };
  },

  draw(st, g, { S, H, n, sw, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const w = st.win, inn = (i) => w && i >= w.l && i < w.r, sp = w && w.d; if (sp) y += 26;
    note("sn", ["chuỗi s", "the string s"], { size: 13 }); const q = cells("s", [...S], (v, i) => (sp && (i === w.x || i === w.y) ? "g1!" : inn(i) ? (st.bad ? "red" : "g2") : v === "1" ? "g0" : ""), { max: 42, h: 34 });
    if (sp) { const a = Math.min(w.x, w.y), b = Math.max(w.x, w.y); g.line("sw", q.X(a), q.y - q.h / 2 - 2, q.X(b), q.y - q.h / 2 - 2, { bend: 26, c: "g1", w: 2.5, arrow: true, layer: 2 }); }
    if (st.aft && w) { note("an", w.d ? ["sau khi đổi", "after the swap"] : ["không cần đổi", "no swap needed"], { size: 13 }); cells("a", [...(w.d ? sw[`${w.x},${w.y}`] : S)], (v, i) => (inn(i) ? "g2!" : ""), { max: 42, h: 34, idx: false }); }
    if (st.plot) { const hi = Math.max(...H), lo = Math.min(...H), u = Math.min(20, 96 / Math.max(1, hi - lo)), c = Math.min(42, (W - 40) / Math.max(1, n)), X = (i) => W / 2 + (i - n / 2) * c, y0 = y + 14, Y = (v) => y0 + (hi - v) * u; note("pn", ["độ cao (số 1 trừ số 0)", "height (1s minus 0s)"], { size: 13 }); const o = 16; g.line("z", X(0) - 8, Y(0) + o, X(n) + 8, Y(0) + o, { c: "line", w: 1, dash: true }); for (let i = 0; i < n; i++) g.line("p" + i, X(i), Y(H[i]) + o, X(i + 1), Y(H[i + 1]) + o, { c: inn(i) ? "g2" : "soft", w: inn(i) ? 4 : 2 }); H.forEach((v, i) => { const e = w && (i === w.l || i === w.r); g.box("d" + i, X(i), Y(v) + o, e ? 13 : 8, e ? 13 : 8, { r: 7, c: e ? "g1" : "g0", fill: "solid", layer: 2 }); }); y = Y(lo) + o + 20; }
    if (st.best != null) chips("b", [[`tốt nhất: ${st.best}`, `best: ${st.best}`]], () => "g2"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
