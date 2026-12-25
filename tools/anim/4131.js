const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4131, Decrypt the Message. A Caesar cipher run backwards, word by word: the key is reduced modulo 26 first, and letters that fall off the front of the alphabet wrap round to z. Viewers play, pause, step or scrub, switch language, change speed and try random messages.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["kdssb#3 zc#28 ej#1"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["az#2 bcd#27"] },
    ex1: { name: ["Khóa khổng lồ", "A huge key"], input: ["xyz#1000000000"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 3), () => arr(r(1, 5), () => String.fromCharCode(97 + r(0, 25))).join("") + "#" + (r(0, 2) ? r(1, 60) : r(1, 1000000000))).join(" ")];
  },
  code: [
    ["với mỗi mẩu trong s.split(\" \"):", "for each token in s.split(\" \"):"],
    ["    chữ, khóa = mẩu.split(\"#\")", "    letters, key = token.split(\"#\")"],
    ["    lùi = khóa % 26", "    shift = key % 26"],
    ["    mỗi chữ c: vị_trí = (c − lùi + 26) % 26", "    each letter c: place = (c − shift + 26) % 26"],
    ["nối các từ bằng dấu cách", "join the words with spaces"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ch = (c, k) => String.fromCharCode((c.charCodeAt(0) - 97 - k + 26) % 26 + 97), T = s.split(" ").map((t) => { const [w, k] = t.split("#"), q = +k % 26; return { w, key: +k, q, out: [...w].map((c) => ch(c, q)).join("") }; }), answer = T.map((t) => t.out).join(" "), big = T.reduce((a, b) => (b.key > a.key ? b : a));
    let wrap = null; T.forEach((t) => [...t.w].forEach((c) => { if (!wrap && c.charCodeAt(0) - 97 < t.q) wrap = [c, t.q, ch(c, t.q)]; }));
    const quote = (x) => `“${x.length > 40 ? x.slice(0, 40) + "…" : x}”`;
    push(0, ["Mỗi từ có một khóa riêng", "Every word has its own key"], ["Thông điệp gồm các mẩu <b>chữ#khóa</b>. Muốn đọc thì lùi mỗi chữ cái đi đúng bằng khóa của mẩu đó.", "The message is made of <b>letters#key</b> tokens. To read it, move each letter back by the key of its token."], { k: 0 });
    push(0, ["Nội dung thật là gì?", "What does it say?"], [`Giải ra được <b>${quote(answer)}</b>.`, `It decrypts to <b>${quote(answer)}</b>.`], { k: 0, all: true });
    push(1, ["Lùi từng bước một?", "Go back one step at a time?"], big.key > 1000 ? [`Khóa ${num(big.key)} nghĩa là lùi <b>${num(big.key)}</b> bước cho mỗi chữ. Nhưng cứ 26 bước là về chỗ cũ!`, `The key ${numE(big.key)} means <b>${numE(big.key)}</b> steps for every letter. But 26 steps bring us back to the start!`] : ["Khóa có thể lên tới <b>một tỉ</b>, quá nhiều bước. Nhưng cứ 26 bước là về chỗ cũ!", "A key can be as large as <b>one billion</b>, far too many steps. But 26 steps bring us back to the start!"], { k: 0 });
    push(1, ["Trừ xong bị âm thì sao?", "What if the result is negative?"], wrap ? [`Chữ ${wrap[0]} lùi ${wrap[1]} thì <b>rơi ra trước a</b>, phải vòng về cuối bảng, thành ${wrap[2]}. Nhiều ngôn ngữ cho −1 % 26 = <b>−1</b>, sai chỗ này.`, `Moving ${wrap[0]} back by ${wrap[1]} <b>falls off before a</b>, so it wraps round to ${wrap[2]}. Many languages give −1 % 26 = <b>−1</b>, a classic bug.`] : ["Ví dụ chữ a lùi 1 phải thành z. Nhiều ngôn ngữ cho −1 % 26 = <b>−1</b>, sai chỗ này.", "For example a moved back by 1 must be z. Many languages give −1 % 26 = <b>−1</b>, a classic bug."], { k: 0 });
    push(2, ["Bảng chữ cái là một vòng tròn", "The alphabet is a ring"], ["Chỉ <b>khóa % 26</b> là quan trọng. Và cộng thêm 26 trước khi chia lấy dư thì kết quả không bao giờ âm.", "Only <b>key % 26</b> matters. And adding 26 before taking the remainder keeps the result from going negative."], { k: 0, lines: [2, 3] });
    T.forEach((t, k) => { push(2, [`Từ ${k + 1}: khóa ${num(t.key)}`, `Word ${k + 1}: key ${numE(t.key)}`], [`Tách ở dấu #. ${num(t.key)} % 26 = <b>${t.q}</b>, vậy lùi ${t.q} chữ.`, `Split at the #. ${numE(t.key)} % 26 = <b>${t.q}</b>, so move back ${t.q} letter${es(t.q)}.`], { k, at: -1, lines: [0, 1, 2] }); [...t.w].slice(0, 6).forEach((c, j) => { const p = c.charCodeAt(0) - 97, z = p - t.q; push(2, [`${c} → ${t.out[j]}`, `${c} → ${t.out[j]}`], [`Chữ ${c} ở vị trí ${p}. ${p} − ${t.q} = ${z < 0 ? `−${-z}, âm nên cộng 26 thành <b>${z + 26}</b>` : `<b>${z}</b>`}, là chữ <b>${t.out[j]}</b>.`, `Letter ${c} is at place ${p}. ${p} − ${t.q} = ${z < 0 ? `−${-z}, negative, so add 26 to get <b>${z + 26}</b>` : `<b>${z}</b>`}, the letter <b>${t.out[j]}</b>.`], { k, at: j, lines: [3] }); }); });
    end([`<b>${quote(answer)}</b>`, `<b>${quote(answer)}</b>`], ["Mỗi chữ một phép tính: <b>O(độ dài chuỗi)</b>, khóa lớn mấy cũng vậy.", "One calculation per letter: <b>O(length of the text)</b>, however large the keys."], ["Đi trên vòng tròn thì hãy <b>lấy dư trước</b>, và cộng thêm một vòng để tránh số âm.", "On a ring, <b>reduce modulo first</b>, and add a full turn to avoid negatives."], { k: 0, all: true, lines: [4] });
    return { answer, steps, T };
  },

  draw(st, g, { T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const run = st.at !== undefined, t = T[st.k], done = (k) => st.all || (run && (k < st.k || k === st.k && st.at >= t.w.length - 1));
    note("cap", ["thông điệp", "message"]); chips("m", T.map((x) => `${x.w}#${x.key}`), (v, k) => (run && k === st.k ? "g0!" : ""));
    note("oc", ["đọc được", "decrypted"]); chips("o", T.map((x, k) => (done(k) ? x.out : "?")), (v, k) => (done(k) ? "g2" : "-"));
    if (run) {
      const c = cells("w", [...t.w], (v, j) => (j === st.at ? "g0!" : ""), { idx: false, max: 46 }); cells("q", [...t.out].map((v, j) => (j <= st.at ? v : "")), (v, j) => (j === st.at ? "g2!" : v ? "g2" : "-"), { idx: false, max: 46 });
      const from = st.at >= 0 ? t.w[st.at] : 0, to = st.at >= 0 ? t.out[st.at] : 0, L = "abcdefghijklmnopqrstuvwxyz", half = W < 640 ? 13 : 26; note("rc", [`lùi ${t.q} trong vòng 26 chữ`, `back ${t.q} on the ring of 26 letters`]);
      for (let q = 0; q < 26; q += half) cells("r" + q + "_", [...L.slice(q, q + half)], (v) => (v === to ? "g2#" : v === from ? "g0#" : ""), { idx: false, h: 26, max: 36, size: 15 });
    }
    if (st.done && String(answer).length <= 34) ans(answer);
    g.text("floor", 0, y, "");
  },
};
