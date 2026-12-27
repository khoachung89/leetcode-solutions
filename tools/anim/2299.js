const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2299, Strong Password Checker II. Check the length first, then read the password once: remember which kinds of characters were seen, and stop if a character equals the one just before it. Viewers play, pause, step or scrub, switch language, change speed and try random passwords of 7 to 10 characters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aB3!xY99"] },
    ex1: { name: ["Mật khẩu mạnh", "A strong password"], input: ["aB3!aB3!"] },
    ex2: { name: ["Quá ngắn", "Too short"], input: ["1aB!"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const f = () => ["abxyz", "ABXYZ", "13579", "!@#$%"][r(0, 3)][r(0, 4)]; const A = [..."aB3!"].sort(() => Math.random() - .5); while (A.length < r(7, 10)) A.push(r(0, 3) || A.length < 7 ? f() : A.at(-1)); return [A.join("")];
  },
  code: [
    "if len(password) < 8: return False",
    "low = up = digit = special = False",
    "for i, ch in enumerate(password):",
    "    if i > 0 and password[i - 1] == ch: return False",
    "    if ch.islower(): low = True",
    "    elif ch.isupper(): up = True",
    "    elif ch.isdigit(): digit = True",
    "    else: special = True",
    "return low and up and digit and special",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, h = (c) => c.replace("&", "&amp;"), KV = ["chữ thường", "chữ hoa", "chữ số", "ký tự đặc biệt"], KE = ["a lower-case letter", "an upper-case letter", "a digit", "a special character"], kind = (c) => (/[a-z]/.test(c) ? 0 : /[A-Z]/.test(c) ? 1 : /[0-9]/.test(c) ? 2 : 3), all = [0, 1, 2, 3].map((k) => [...s].some((c) => kind(c) === k)), dup = [...s].findIndex((c, i) => i && s[i - 1] === c);
    const plain = n >= 8 && /[a-z]/.test(s) && /[A-Z]/.test(s) && /\d/.test(s) && /[!@#$%^&*()\-+]/.test(s) && !/(.)\1/.test(s), miss = all.findIndex((x) => !x);
    const why = plain ? null : n < 8 ? [`chỉ có ${n} ký tự`, `it has only ${n} character${es(n)}`] : dup > 0 ? [`hai ký tự “${h(s[dup])}” đứng cạnh nhau`, `two “${h(s[dup])}”s stand side by side`] : [`thiếu ${KV[miss]}`, `it lacks ${KE[miss]}`];
    push(0, ["Mật khẩu này có mạnh không?", "Is this password strong?"], ["Cần dài ít nhất <b>8</b>, có đủ <b>bốn loại</b> ký tự, và không có hai ký tự giống nhau <b>đứng cạnh nhau</b>.", "It needs at least <b>8</b> characters, all <b>four kinds</b>, and no two equal characters <b>side by side</b>."], { i: -1 });
    push(0, plain ? ["Mạnh: đạt mọi điều kiện", "Strong: every rule holds"] : ["Không mạnh", "Not strong"], plain ? ["Đủ dài, đủ bốn loại, không có cặp trùng kề nhau.", "Long enough, all four kinds, and no equal neighbours."] : [`Lý do: <b>${why[0]}</b>.`, `The reason: <b>${why[1]}</b>.`], { i: -1, bad: n >= 8 && dup > 0 ? dup : 0 });
    const four = all.every(Boolean);
    push(1, ["Đủ bốn loại là xong?", "All four kinds, so it is fine?"], four && !plain ? [`Mật khẩu này có đủ cả bốn loại mà vẫn <b>không mạnh</b>: ${why[0]}.`, `This password has all four kinds and is still <b>not strong</b>: ${why[1]}.`] : four ? ["Ở đây thì đúng. Nhưng chỉ cần lặp một ký tự kề nhau, như “99”, là hỏng.", "Here it is. But one repeated neighbour, such as “99”, would spoil it."] : ["Ở đây còn chưa đủ bốn loại. Mà đủ rồi vẫn phải xem <b>độ dài</b> và <b>cặp kề nhau</b>.", "Here even the four kinds are not complete. And the <b>length</b> and the <b>neighbours</b> matter too."], { i: -1, bad: n >= 8 && dup > 0 ? dup : 0 });
    push(1, ["Một lượt đọc là đủ cho mọi điều kiện", "One reading covers every rule"], ["Loại ký tự: chỉ nhìn <b>chính nó</b>. Trùng kề: chỉ so với ký tự <b>ngay trước</b>. Nên vừa đọc vừa đánh dấu.", "The kind needs only <b>the character itself</b>. Equal neighbours need only <b>the one before</b>. So tick things off while reading."], { i: -1 });
    let answer = true; const f = [false, false, false, false];
    push(2, n < 8 ? [`Dài ${n}, chưa tới 8: loại ngay`, `Length ${n}, below 8: rejected at once`] : [`Dài ${n}: đạt`, `Length ${n}: fine`], n < 8 ? ["Không cần đọc ký tự nào nữa.", "No need to read any characters."] : ["Ít nhất phải là 8. Giờ mới đọc từng ký tự.", "It must be at least 8. Now read the characters one by one."], { i: -1, len: n >= 8 ? 1 : 2, lines: n < 8 ? [0] : [0, 1] });
    if (n < 8) answer = false; else { for (let i = 0; i < n && answer; i++) { const k = kind(s[i]); if (i && s[i - 1] === s[i]) { answer = false; push(2, [`“${s[i]}” giống ký tự ngay trước`, `“${s[i]}” equals the one just before`], ["Có hai ký tự trùng đứng cạnh nhau. <b>Dừng</b>, trả lời sai.", "Two equal characters stand side by side. <b>Stop</b> and answer false."], { i, f: [...f], len: 1, bad: i, lines: [2, 3] }); break; } const had = f[k]; f[k] = true; push(2, [`“${s[i]}” là ${KV[k]}`, `“${s[i]}” is ${KE[k]}`], [(i ? `Khác “${h(s[i - 1])}” đứng trước. ` : "Chưa có ký tự nào đứng trước. ") + (had ? "Loại này đã có rồi." : "Đánh dấu <b>đã có</b> loại này."), (i ? `It differs from the “${h(s[i - 1])}” before it. ` : "Nothing comes before it. ") + (had ? "This kind was already ticked." : "Tick this kind <b>off</b>.")], { i, f: [...f], len: 1, k, lines: [2, 3, 4 + k] }); }
    if (answer) { answer = f.every(Boolean); push(2, answer ? ["Cả bốn loại đều đã có", "All four kinds were seen"] : [`Đọc hết mà vẫn thiếu ${KV[miss]}`, `At the end, ${KE[miss]} is missing`], answer ? ["Đọc hết mà không gặp cặp trùng kề. Trả lời <b>đúng</b>.", "The end was reached with no equal neighbours. Answer <b>true</b>."] : ["Thiếu một loại là không mạnh. Trả lời <b>sai</b>.", "One missing kind is enough to fail. Answer <b>false</b>."], { i: n, f: [...f], len: 1, last: true, lines: [8] }); } }
    if (answer !== plain) throw new Error("recorded run differs from the pattern checks");
    end(answer ? ["Mật khẩu mạnh: <b>đúng</b>.", "The password is strong: <b>true</b>."] : [`Không mạnh, vì ${why[0]}: <b>sai</b>.`, `Not strong, because ${why[1]}: <b>false</b>.`], ["Đọc một lượt: <b>O(n)</b>. Chỉ nhớ bốn dấu đã có.", "One pass: <b>O(n)</b>. Only four ticks are remembered."], ["Nhiều điều kiện mà điều kiện nào cũng chỉ nhìn <b>gần</b>? Gộp vào <b>một lượt đọc</b>, và dừng ngay khi thấy sai.", "Many rules that each look only <b>nearby</b>? Merge them into <b>one pass</b>, and stop as soon as one fails."], { i: n, f: [...f], len: n >= 8 ? 1 : 2, bad: n >= 8 && dup > 0 ? dup : 0, last: true });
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
    y += 4; cells("s", [...s], (v, i) => (st.bad && (i === st.bad || i === st.bad - 1) ? "red#" : i === st.i ? "g1#" : st.f && i < st.i && !(st.bad && i > st.bad) ? "g2" : "g0"), { max: 46, h: 40, size: 20 });
    if (st.i >= 1 && st.i < s.length && !st.done) note("cmp", [`“${s[st.i - 1]}” ${st.bad ? "=" : "≠"} “${s[st.i]}”`, `“${s[st.i - 1]}” ${st.bad ? "=" : "≠"} “${s[st.i]}”`], { size: 15, bold: true, c: st.bad ? "red" : "ink" }); else if (st.f && !st.done) y += 25;
    if (st.len) { const F = st.f || [false, false, false, false], dup = !!st.bad, L = [[`dài ≥ 8`, `length ≥ 8`], ["chữ thường", "lower case"], ["chữ hoa", "upper case"], ["chữ số", "digit"], ["đặc biệt", "special"], ["không trùng kề", "no equal neighbours"]]; chips("q", L.map((t, j) => { const m = j === 0 ? (st.len === 1 ? "✓ " : "✗ ") : j === 5 ? (dup ? "✗ " : st.last && st.len === 1 ? "✓ " : "") : F[j - 1] ? "✓ " : st.last && !dup && st.len === 1 ? "✗ " : ""; return t.map((x) => m + x); }), (v, j) => (v[0][0] === "✓" ? "g2" : v[0][0] === "✗" ? "red" : "line") + (st.k !== undefined && j === st.k + 1 ? "!" : ""), { size: 14.5, h: 32 }); }
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
