const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1392, Longest Happy Prefix. A copy of the string slides under itself, and a mismatch reuses shorter matches already known. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a KMP prefix function visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabaaab"] },
    aba: { name: ["Đầu cuối chồng nhau", "Overlapping ends"], input: ["ababab"] },
    none: { name: ["Không có", "No such prefix"], input: ["abcd"] },
  },
  random() { const n = 6 + Math.floor(Math.random() * 3); let s = ""; while (s.length < n) s += Math.random() < 0.62 ? "a" : "b"; return [s]; },
  code: [
    ["pi = [0] * n;  k = 0       # k: độ dài đang khớp", "pi = [0] * n;  k = 0       # k: length matched so far"],
    "for i in range(1, n):",
    "    while k > 0 and s[i] != s[k]:",
    ["        k = pi[k - 1]      # lùi về đoạn khớp ngắn hơn", "        k = pi[k - 1]      # fall back to a shorter match"],
    "    if s[i] == s[k]: k += 1",
    "    pi[i] = k",
    "return s[:pi[n - 1]]",
  ],

  record([s]) {
    const n = s.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), pi = [0], cmp = []; let k = 0; for (let i = 1; i < n; i++) { for (;;) { const ok = s[i] === s[k], from = k; if (ok) k++; else if (k) { cmp.push({ i, k, ok, to: pi[k - 1] }); k = pi[k - 1]; continue; } pi[i] = k; cmp.push({ i, k: from, ok, end: true, pi: k }); break; } }
    const len = pi[n - 1], ans = s.slice(0, len), Q = (x) => `"${x}"`, letters = (x) => [`${x} chữ`, x === 1 ? "1 letter" : `${x} letters`];
    if (n <= 400) { let z = n - 1; while (z > 0 && !s.endsWith(s.slice(0, z))) z--; if (z !== len) throw new Error(`trying every length gives ${z}, not ${len}`); }

    push(0, ["Vừa là đầu, vừa là đuôi", "Both a start and an end"], ["Tìm đoạn <b>dài nhất</b> vừa đứng ở đầu, vừa đứng ở cuối chuỗi, mà không phải cả chuỗi. Không có thì trả về chuỗi rỗng.", "Find the <b>longest</b> piece that both starts and ends the string, but is not the whole string. If there is none, return an empty string."], {});
    push(1, ["Thử từng độ dài?", "Try every length?"], ["Trượt bản sao từng ô rồi so <b>lại từ đầu</b> mỗi lần. Chuỗi 100 000 chữ có thể tốn cỡ <b>5 tỉ phép so</b>.", "Slide a copy one place at a time and compare <b>from scratch</b> each time. With 100,000 letters that can take about <b>5 billion comparisons</b>."], { shift: n > 1 ? 1 : 0, all: true });
    push(2, ["Nhớ lại những gì đã khớp", "Remember what matched"], ["Với mỗi vị trí, ghi <b>độ dài đoạn đầu cũng là đoạn cuối</b> tính tới đó. Số ở ô trước giúp tính ô sau.", "For each position, note <b>the length of the start that is also the end</b> up to there. Earlier numbers help with the next one."], { pi: [0], lines: [0] });
    if (cmp.length <= 24) { const cur = [0]; cmp.forEach(({ i, k, ok, to, end, pi: v }) => { const st = { i, k, ok, shift: i - k }; if (!end) push(2, [`So chữ ${i + 1}: khác nhau`, `Letter ${i + 1}: different`], [`Đang khớp ${letters(k)[0]} nhưng '${s[i]}' khác '${s[k]}'. Đoạn đã khớp có ${to ? `phần đầu trùng phần cuối dài <b>${to}</b>, nên <b>trượt tới đó</b>` : "<b>không có</b> phần đầu trùng phần cuối, nên so lại từ chữ đầu"}.`, `${letters(k)[1]} ${k === 1 ? "matches" : "match"}, but '${s[i]}' is not '${s[k]}'. The matched piece has ${to ? `a start equal to its end of length <b>${to}</b>, so <b>slide there</b>` : "<b>no</b> start equal to its end, so go back to the first letter"}.`], { ...st, pi: cur.slice(), use: k - 1, calc: [{ t: `k = pi[${k - 1}] = ${to}`, c: "red" }], lines: [1, 2, 3] });
        else { cur.push(v); push(2, ok ? [`So chữ ${i + 1}: khớp`, `Letter ${i + 1}: a match`] : [`So chữ ${i + 1}: không khớp gì`, `Letter ${i + 1}: nothing matches`], ok ? [`'${s[i]}' giống nhau, đoạn khớp dài thêm thành <b>${v}</b>.`, `'${s[i]}' is the same in both, so the match grows to <b>${v}</b>.`] : [`Chữ '${s[i]}' khác cả chữ đầu '${s[0]}', nên ghi <b>0</b>.`, `'${s[i]}' differs even from the first letter '${s[0]}', so write <b>0</b>.`], { ...st, pi: cur.slice(), calc: [{ t: `pi[${i}] = ${v}`, c: ok ? "g2" : "g0" }], lines: ok ? [1, 4, 5] : [1, 2, 4, 5] }); } }); }
    else push(2, ["So dần tới cuối chuỗi", "Compare to the end"], ["Khớp thì dài thêm một, không khớp thì lùi về đoạn ngắn hơn đã biết.", "A match adds one, a mismatch falls back to a shorter known match."], { lines: [1, 2, 3, 4, 5] });
    const E = { pi: pi.slice(), shift: n - len, win: len, end: true };
    push(3, len ? [`Kết quả: ${n > 20 ? letters(len)[0] : Q(ans)}`, `Result: ${n > 20 ? letters(len)[1] : Q(ans)}`] : ["Kết quả: chuỗi rỗng", "Result: empty string"], len ? [`Số cuối cùng là <b>${len}</b>, nên lấy ${letters(len)[0]} đầu tiên.`, `The last number is <b>${len}</b>, so take the first ${letters(len)[1]}.`] : ["Số cuối cùng là <b>0</b>: không đoạn nào vừa là đầu vừa là đuôi.", "The last number is <b>0</b>: no piece is both a start and an end."], { ...E, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ làm đoạn khớp dài thêm tối đa một, nên cũng chỉ lùi bấy nhiêu lần: <b>khoảng 2n phép so</b>.", "Each letter adds at most one to the match, so there are no more fallbacks than that: <b>about 2n comparisons</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi lệch, <b>đừng so lại từ đầu</b>. Phần đã khớp cho biết sẵn nên trượt tới đâu.", "On a mismatch, <b>do not start over</b>. The part that matched already tells you where to slide."], E);
    return { answer: ans, steps, s, n };
  },

  draw(st, g, { s, n }) {
    const { W } = g, side = W > 640; if (n > 20) { g.text("big", W / 2, 60, [`chuỗi ${n} chữ`, `a string of ${n} letters`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = side ? 110 : 64, u = Math.min(side ? 56 : 42, (W - lab - 4) / n), h = Math.min(38, u - 4), x0 = (W - lab - u * n) / 2 + lab, X = (i) => x0 + (i + 0.5) * u, yA = 32, yB = 98, yP = 172, z = (a, i) => g.text(a, x0 - 10, i, { la: ["chuỗi", "string"], lb: ["bản sao", "copy"], lp: ["đã ghi", "noted"] }[a], { size: 14, a: "end" });
    const sh = st.shift, has = sh !== undefined && sh < n; z("la", yA); if (has) z("lb", yB); if (st.pi) z("lp", yP);
    const kind = (i) => { if (!has) return ""; const c = i - sh; if (c < 0) return ""; if (st.all) return s[i] === s[c] ? "g2" : "red"; if (st.win) return "g2"; if (i === st.i) return st.ok ? "g2" : "red"; return i < st.i ? "g0" : ""; };
    for (let i = 0; i < n; i++) { const c = kind(i), on = i === st.i || (st.win && c); const start = st.win && i < st.win; g.box("a" + i, X(i), yA, u - 4, h, { t: s[i], size: 18, bold: true, c: start || c ? c || "g2" : "soft", fill: start || c ? "tint" : "pane", on: !!(on || start), r: 6 }); }
    if (has) for (let i = 0; i + sh < n; i++) { const c = kind(i + sh); g.box("b" + i, X(i + sh), yB, u - 4, h, { t: s[i], size: 18, bold: !!c, c: c || "soft", fill: c ? "tint" : "pane", on: i + sh === st.i || !!st.win, dim: !c, r: 6 }); if (c) g.line("m" + i, X(i + sh), yA + h / 2 + 5, X(i + sh), yB - h / 2 - 5, { c, w: 2, dash: c === "red" }); }
    if (st.pi) for (let i = 0; i < n; i++) { const v = st.pi[i], use = i === st.use, now = i === st.pi.length - 1 && st.i === i, fin = st.end && i === n - 1; g.box("p" + i, X(i), yP, u - 4, 32, { t: v === undefined ? "" : String(v), size: 16, bold: use || now || fin, c: use ? "red" : fin || now ? "g2" : "soft", fill: use || now || fin ? "tint" : "pane", on: use || now || fin, r: 6 }); }
    g.text("floor", 0, 204, "");
  },
};
