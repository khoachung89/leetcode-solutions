const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3983, Subsequence After One Replacement. A changed letter can sit on any free slot, so match everything before it as early as possible and everything after it as late as possible, then look for one slot in between. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abxd", "acbbd"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["plane", "apple"] },
    ex1: { name: ["Không cần đổi", "No change needed"], input: ["cat", "chat"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = (n) => arr(n, () => "abc"[r(0, 2)]).join(""); return [w(r(1, 5)), w(r(1, 8))];
  },
  code: [
    ["trước[i] = ô trống đầu tiên sau khi khớp s[0..i) sớm nhất", "pre[i] = first free slot after matching s[0..i) as early as possible"],
    ["nếu khớp hết được s:   return true", "if all of s matches:   return true"],
    ["sau[i] = ô bắt đầu khi khớp s[i..] muộn nhất", "suf[i] = starting slot when matching s[i..] as late as possible"],
    ["với mỗi i:   (đổi s[i])", "for each i:   (change s[i])"],
    ["    nếu trước[i] < sau[i + 1]:   return true", "    if pre[i] < suf[i + 1]:   return true"],
    ["return false", "return false"],
  ],

  record([S, T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = S.length, n = T.length, L = [], R = Array(m).fill(-1); let j = 0; for (let i = 0; i < m; i++) { while (j < n && T[j] !== S[i]) j++; if (j >= n) break; L.push(j++); } j = n - 1; let rk = m; for (let i = m - 1; i >= 0; i--) { while (j >= 0 && T[j] !== S[i]) j--; if (j < 0) break; R[i] = j--; rk = i; }
    const full = L.length === m, pre = (i) => (i ? (i <= L.length ? L[i - 1] + 1 : n + 1) : 0), suf = (i) => (i >= m ? n : i >= rk ? R[i] : -1); let hit = -1; const log = []; if (!full && m <= n) for (let i = 0; i < m; i++) { const a = pre(i), b = suf(i + 1), ok = a < b && a < n; log.push({ i, a, b, ok }); if (ok) { hit = i; break; } }
    const answer = m <= n && (full || hit >= 0), plan = (i) => Array.from({ length: m }, (_, q) => (q < i ? (q < L.length ? L[q] : null) : q === i ? null : R[q] >= 0 ? R[q] : null)), done = full ? L : hit >= 0 ? plan(hit).map((v, q) => (q === hit ? pre(hit) : v)) : null;
    push(0, ["Tìm s bên trong t, theo đúng thứ tự", "Find s inside t, in order"], [`Các chữ của "${S}" phải xuất hiện lần lượt trong "${T}", <b>được bỏ cách</b>.`, `The letters of "${S}" must appear one after another in "${T}", <b>gaps allowed</b>.`], {});
    push(0, ["Được đổi nhiều nhất một chữ của s", "At most one letter of s may change"], answer ? (full ? ["Ở đây không cần đổi chữ nào: đáp án là <b>true</b>.", "Here nothing needs changing: the answer is <b>true</b>."] : [`Đổi chữ ${S[hit]} ở vị trí ${hit} thành ${T[pre(hit)]} là được: <b>true</b>.`, `Change the ${S[hit]} at place ${hit} into ${T[pre(hit)]} and it works: <b>true</b>.`]) : ["Đổi một chữ vẫn chưa đủ: đáp án là <b>false</b>.", "One change is not enough: the answer is <b>false</b>."], done ? { P: done, hot: full ? undefined : hit } : {});
    push(1, ["Thử đổi thành từng chữ cái?", "Try all 26 letters?"], ["26 chữ × 100.000 vị trí, mỗi lần dò lại cả hai chuỗi: <b>hàng trăm tỉ</b> bước.", "26 letters × 100,000 places, rescanning both strings each time: <b>hundreds of billions</b> of steps."], {});
    push(1, ["Đổi ngay chữ đầu tiên bị kẹt?", "Just change the first letter that gets stuck?"], ["Khớp từ trái tới khi kẹt rồi đổi, có thể <b>đã đi quá xa</b>, không còn chỗ cho phần sau. Phải xét cả hai phía.", "Matching from the left until stuck may have <b>gone too far</b>, leaving no room for the rest. Both sides must be weighed."], { P: L.concat(Array(m - L.length).fill(null)) });
    push(2, ["Chữ được đổi khớp với mọi ô", "The changed letter fits any slot"], ["Đổi thành chữ gì cũng được, nên chỉ cần <b>một ô trống</b> nằm giữa phần trước và phần sau.", "It can become any letter, so we just need <b>one free slot</b> between the part before and the part after."], {});
    push(2, ["Khớp từ trái, sớm nhất", "Match from the left, early"], full ? ["Mọi chữ đều khớp: s đã nằm sẵn trong t. <b>Không cần đổi</b>.", "Every letter matches: s is already inside t. <b>No change needed</b>."] : [L.length ? `Khớp được ${L.length} chữ đầu, ở ô ${L.join(", ")}, rồi kẹt ở chữ <b>${S[L.length]}</b>.` : `Kẹt ngay ở chữ đầu <b>${S[0]}</b>.`, L.length ? `The first ${L.length} letter${es(L.length)} match at slot${es(L.length)} ${L.join(", ")}, then <b>${S[L.length]}</b> gets stuck.` : `The very first letter <b>${S[0]}</b> gets stuck.`], { P: L.concat(Array(m - L.length).fill(null)), lines: full ? [0, 1] : [0] });
    if (!full) push(2, ["Khớp từ phải, muộn nhất", "Match from the right, late"], [m - rk ? `Khớp được ${m - rk} chữ cuối, ở ô ${R.slice(rk).join(", ")}.` : `Chữ cuối <b>${S[m - 1]}</b> không có trong t, chưa khớp được chữ nào.`, m - rk ? `The last ${m - rk} letter${es(m - rk)} match at slot${es(m - rk)} ${R.slice(rk).join(", ")}.` : `The last letter <b>${S[m - 1]}</b> is not in t, so nothing matches yet.`], { P: R.map((v) => (v >= 0 ? v : null)), late: true, lines: [2] });
    if (m > n) push(2, ["s dài hơn t", "s is longer than t"], [`${m} chữ không thể nằm trong ${n} ô. <b>Không được</b>.`, `${m} letters cannot fit into ${n} slot${es(n)}. <b>Impossible</b>.`], { lines: [5] });
    log.slice(0, 8).forEach((l) => { const pv = l.a <= n, sv = l.b >= 0; push(2, [`Đổi chữ ${S[l.i]} ở vị trí ${l.i}: ${l.ok ? "được" : "không được"}`, `Change ${S[l.i]} at place ${l.i}: ${l.ok ? "works" : "fails"}`], l.ok ? [`Phần trước chiếm tới trước ô ${l.a}, phần sau bắt đầu ở ${l.b === n ? "cuối" : `ô ${l.b}`}. <b>Còn ô ${l.a}</b> cho chữ này.`, `The part before ends ahead of slot ${l.a}, the part after starts at ${l.b === n ? "the end" : `slot ${l.b}`}. <b>Slot ${l.a} is free</b>.`] : !pv ? ["Phần phía trước <b>đã không khớp được</b>.", "The part before it <b>cannot be matched</b>."] : !sv ? ["Phần phía sau <b>không khớp được</b>.", "The part after it <b>cannot be matched</b>."] : [`Phần trước cần tới ô ${l.a}, phần sau bắt đầu từ ${l.b === n ? "cuối" : `ô ${l.b}`}: <b>không còn ô trống</b>.`, `The part before runs up to slot ${l.a}, the part after starts at ${l.b === n ? "the end" : `slot ${l.b}`}: <b>no free slot</b>.`], { P: l.ok ? done : plan(l.i), hot: l.i, fail: !l.ok, lines: l.ok ? [3, 4] : [3] }); });
    end([`Đáp án là <b>${answer}</b>.`, `The answer is <b>${answer}</b>.`], ["Một lượt từ trái, một lượt từ phải: <b>O(m + n)</b>.", "One pass from the left, one from the right: <b>O(m + n)</b>."], ["Được sửa một chỗ: chuẩn bị <b>phần trước tốt nhất</b> và <b>phần sau tốt nhất</b>, rồi thử từng chỗ sửa.", "When one fix is allowed, prepare <b>the best before</b> and <b>the best after</b>, then try each place."], done ? { P: done, hot: full ? undefined : hit, lines: [full ? 1 : 4] } : { lines: [5] });
    return { answer, steps, S, T, m };
  },

  draw(st, g, { S, T, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const col = (i) => (i === st.hot ? (st.fail ? "red!" : "g2!") : st.P && st.P[i] !== null && st.P[i] !== undefined ? (st.late || (st.hot !== undefined && i > st.hot) ? "g1" : "g0") : st.P ? "~" : "");
    note("sn", ["s: các chữ cần tìm", "s: the letters to find"], { size: 13 }); const a = cells("s", [...S], (v, i) => col(i), { max: 46, h: 36 }); y += 32;
    const b = cells("t", [...T], (v, i) => { const q = st.P ? st.P.indexOf(i) : -1; return q >= 0 ? col(q) : ""; }, { max: 46, h: 36 }); note("tn", ["t: tìm ở trong này", "t: look in here"], { size: 13 });
    if (st.P) st.P.forEach((p, i) => { if (p === null || p === undefined) return; const s = col(i); g.line("l" + i, a.X(i), a.y + 40, b.X(p), b.y - 20, { c: s.replace(/[!~]/, ""), w: s.includes("!") ? 4 : 2.5 }); });
    if (st.hot !== undefined && !st.done) note("hn", st.fail ? ["đỏ: chữ thử đổi, không có chỗ", "red: the letter we change, no room"] : ["xanh lá: chữ được đổi", "green: the changed letter"], { size: 13 });
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
