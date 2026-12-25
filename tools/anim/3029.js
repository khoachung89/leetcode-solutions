const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3029, Minimum Time to Revert Word to Initial State I. After t seconds the leftover end of the word has slid to the front, and everything after it is free to choose. So the word can return exactly when that leftover equals its own beginning. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abxabcab", 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abacaba", 3] },
    ex1: { name: ["Phải thay hết cả từ", "The whole word must go"], input: ["abcd", 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const s = arr(r(4, 10), () => "ab"[r(0, 1)]).join(""); return [s, r(1, Math.min(4, s.length))];
  },
  code: [
    ["t = 1", "t = 1"],
    ["lặp:", "repeat:"],
    ["    còn = từ[t · k ..]          (phần gốc còn sót, đã trượt lên đầu)", "    rest = word[t · k ..]          (what is left, slid to the front)"],
    ["    còn rỗng,   hoặc từ mở đầu bằng còn:   trả về t", "    rest is empty,   or the word starts with rest:   return t"],
    ["    t += 1", "    t += 1"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 12, T = []; let answer = 1; for (;;) { const o = answer * k, rest = s.slice(o), ok = s.startsWith(rest); let q = 0; while (q < rest.length && rest[q] === s[q]) q++; if (sm) T.push({ t: answer, o: Math.min(o, n), q, ok }); if (ok) break; answer++; }
    const L = T.at(-1);
    push(0, [`Mỗi giây: bỏ ${k} chữ đầu, thêm ${k} chữ cuối`, `Each second: drop ${k} in front, add ${k} at the end`], ["Chữ thêm vào <b>tùy ta chọn</b>. Sau ít nhất mấy giây thì từ trở lại như cũ?", "The added letters are <b>ours to choose</b>. After how many seconds can the word be itself again?"], {});
    push(0, [`Sớm nhất là ${num(answer)} giây`, `The earliest is ${numE(answer)} second${es(answer)}`], ["Ô xanh lá là phần gốc còn lại, ô nét đứt là chữ thêm vào.", "Green cells are left from the original, dashed ones are added."], L || {});
    push(1, ["Thử mọi cách chọn chữ thêm vào?", "Try every choice of added letters?"], [`Riêng một giây đã có <b>26 mũ ${k}</b> cách.`, `One second alone has <b>26 to the ${k}</b> choices.`], {});
    push(2, ["Chữ thêm vào luôn chọn đúng được", "Added letters can always be right"], [`Sau t giây chỉ còn <b>đoạn cuối</b> từ vị trí t · ${k}. Chỉ cần nó <b>khớp phần đầu</b> của từ.`, `After t seconds only the <b>end</b> from position t · ${k} is left. It just has to <b>match the start</b>.`], { lines: [0, 1, 2] });
    T.forEach((t) => push(2, [`t = ${t.t}: ${t.ok ? "được" : "chưa được"}`, `t = ${t.t}: ${t.ok ? "it works" : "not yet"}`], t.o >= n ? ["Không còn chữ gốc nào: ta <b>viết lại cả từ</b>.", "No original letter is left: we <b>write the whole word</b>."] : t.ok ? [`"${s.slice(t.o)}" đúng là phần đầu của từ. Phần sau tự thêm.`, `"${s.slice(t.o)}" is how the word starts. We add the rest.`] : [`Vị trí ${t.q} cần <b>${s[t.q]}</b> nhưng là <b>${s[t.o + t.q]}</b>.`, `Position ${t.q} should be <b>${s[t.q]}</b> but holds <b>${s[t.o + t.q]}</b>.`], { ...t, lines: t.ok ? [2, 3] : [2, 3, 4] })); if (!sm) push(2, ["Thử t = 1, 2, 3, ...", "Try t = 1, 2, 3, ..."], ["Mỗi lần so đoạn cuối với phần đầu.", "Each time compare the end with the start."], { lines: [1, 2, 3, 4] });
    end([`Sớm nhất: <b>${num(answer)}</b> giây.`, `The earliest: <b>${numE(answer)}</b> second${es(answer)}.`], ["Nhiều nhất n / k lần, mỗi lần O(n): <b>O(n² / k)</b>.", "At most n / k tries of O(n): <b>O(n² / k)</b>."], ["Cái gì <b>tự chọn được</b> thì khỏi thử. Từ dài thì so bằng hàm Z.", "What we can <b>choose freely</b> needs no trying. For long words use the Z function."], { ...(L || {}), lines: [3] });
    return { answer, steps, s, k, n, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { s, k, n, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(từ quá dài để vẽ)", "(word too long to draw)"]); else { const on = st.t != null; note("wn", ["từ ban đầu:", "the original word:"], { size: 13 }); cells("a", [...s], (c, i) => (on ? (i < st.o ? "-" : "g0") : ""), { max: 42 }); if (on) { const rest = s.slice(st.o), nx = [...s].map((c, i) => (i < rest.length ? rest[i] : st.ok ? c : "?")); note("nn", [`sau ${st.t} giây:`, `after ${st.t} second${st.t === 1 ? "" : "s"}:`], { size: 13 }); cells("q", nx, (c, i) => (i < rest.length ? (i < st.q ? "g2!" : i === st.q ? "red#" : "g0") : "soft~"), { max: 42 }); } chips("z", [[`k = ${k}`, `k = ${k}`], ...(on ? [[`đã bỏ: ${st.o} chữ`, `dropped: ${st.o}`]] : [])], (_, i) => (i ? "g4" : "soft"), { size: 13 }); }
    if (st.done) ans([`${out} giây`, `${outE} ${one ? "second" : "seconds"}`]);
    g.text("floor", 0, y, "");
  },
};
