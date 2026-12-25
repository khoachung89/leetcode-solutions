const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1366, Rank Teams by Votes. Count for each team how many first places, second places and so on it got. The rules then just say: compare these rows from left to right, and use the letter if they are equal. Viewers play, pause, step or scrub, switch language, change speed and try random small ballots.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["ABCD", "ACDB", "BACD", "BDCA", "CBAD"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["ABC", "ACB", "ABC", "ACB", "ACB"]] },
    ex1: { name: ["Hòa ở mọi hạng", "Tied everywhere"], input: [["BCA", "CAB", "ABC"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 5), b = [..."ABCDE"].slice(0, m), sh = () => { const p = [...b]; for (let i = m - 1; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } return p.join(""); }; return [arr(r(1, 6), sh)];
  },
  code: [
    ["đếm[đội][hạng] = số phiếu xếp đội đó vào hạng đó", "count[team][place] = ballots putting that team in that place"],
    ["đọc từng phiếu:     đội ở vị trí p     →     đếm[đội][p] + 1", "for each ballot:     team at place p     →     count[team][p] + 1"],
    ["sắp xếp các đội:     so hai hàng số từ trái sang phải", "sort the teams:     compare two rows from left to right"],
    ["    chỗ khác nhau đầu tiên:     ai nhiều phiếu hơn đứng trước", "    first difference:     more ballots goes first"],
    ["    giống hết:     chữ cái nhỏ hơn đứng trước", "    all equal:     the smaller letter goes first"],
  ],

  record([B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = B[0].length, tm = [...B[0]].sort(), C = {}; tm.forEach((t) => { C[t] = Array(m).fill(0); }); const sm = m <= 6 && B.length <= 7, T = []; B.forEach((b) => { [...b].forEach((t, p) => { C[t][p]++; }); if (sm) T.push(tm.map((t) => [...C[t]])); }); const cmp = (x, y) => { for (let p = 0; p < m; p++) if (C[x][p] !== C[y][p]) return C[y][p] - C[x][p]; return x < y ? -1 : 1; }, od = [...tm].sort(cmp), answer = od.join(""), mx = Math.max(...tm.map((t) => C[t][0])), tie = tm.filter((t) => C[t][0] === mx), Z = tm.map(() => Array(m).fill(0)), F = tm.map((t) => [...C[t]]); const ord = (p, l) => (l ? ["first", "second", "third"][p] || `${p + 1}th` : ["nhất", "nhì", "ba"][p] || String(p + 1));
    push(0, ["Xếp hạng các đội theo phiếu bầu", "Rank the teams by the ballots"], [`Mỗi phiếu xếp hết các đội từ hạng nhất xuống. Ai nhiều <b>hạng nhất</b> hơn đứng trước; hòa thì so hạng nhì, rồi hạng ba…; hòa hết thì theo chữ cái.`, `Each ballot orders all teams from first place down. More <b>first places</b> goes ahead; ties look at second places, then third…; if all tie, use the letter.`], { V: Z, k: 0 });
    push(0, sm ? [`Thứ tự: ${answer}`, `The order: ${answer}`] : ["Có một thứ tự duy nhất", "There is exactly one order"], ["Bảng cho biết mỗi đội được mấy phiếu ở từng hạng.", "The table tells how many ballots put each team in each place."], { V: F, k: B.length, so: 1 });
    push(1, ["Chỉ đếm hạng nhất?", "Count first places only?"], tie.length > 1 ? [`${sm ? `<b>${tie.join(", ")}</b>` : "Nhiều đội"} cùng có ${num(mx)} phiếu hạng nhất, <b>chưa phân được</b>. Tách từng nhóm hòa ra xét tiếp thì rất rối.`, `${sm ? `<b>${tie.join(", ")}</b>` : "Several teams"} all have ${numE(mx)} first place${es(mx)}, <b>still undecided</b>. Splitting off each tied group by hand gets messy.`] : ["Các đội còn lại có thể <b>hòa nhau</b>. Tách từng nhóm hòa ra xét tiếp thì rất rối.", "The remaining teams may <b>tie</b>. Splitting off each tied group by hand gets messy."], { V: F, k: B.length, c0: 0, ti: tie });
    push(2, ["Mỗi đội là một hàng số", "Each team is a row of numbers"], ["Số phiếu hạng nhất, hạng nhì, hạng ba… Luật của đề chính là <b>so hai hàng từ trái sang phải</b>, như so hai từ trong từ điển.", "First places, second places, third places… The rules simply <b>compare two rows from left to right</b>, like words in a dictionary."], { V: Z, k: 0, lines: [0] });
    if (sm) T.forEach((V, i) => push(2, [`Phiếu ${i + 1}: ${B[i]}`, `Ballot ${i + 1}: ${B[i]}`], ["Mỗi đội được thêm 1 ở cột hạng của mình.", "Each team gains 1 in the column of its place."], { V, k: i + 1, b: i, lines: [1] })); else push(2, ["Đọc hết các phiếu", "Read all ballots"], ["Mỗi chữ cái cộng 1 vào một ô.", "Each letter adds 1 to one cell."], { V: Z, k: 0, lines: [1] });
    if (sm) { for (let i = 0; i + 1 < m && i < 5; i++) { const x = od[i], y = od[i + 1]; let p = 0; while (p < m && C[x][p] === C[y][p]) p++; push(2, [`${x} đứng trước ${y}`, `${x} comes before ${y}`], p === m ? ["Hai hàng giống hệt nhau, nên xếp theo chữ cái.", "The two rows are identical, so the letter decides."] : [`${p ? `${p === 1 ? "Hạng nhất" : `${p} hạng đầu`} hòa. ` : ""}Hạng ${ord(p)}: <b>${C[x][p]} &gt; ${C[y][p]}</b>.`, `${p ? `${p === 1 ? "First place" : `The first ${p} places`} tie${p === 1 ? "s" : ""}. ` : ""}In ${ord(p, 1)} place: <b>${C[x][p]} &gt; ${C[y][p]}</b>.`], { V: F, k: B.length, so: 1, pr: [x, y], pc: p, lines: p === m ? [2, 4] : [2, 3] }); } } else push(2, ["Sắp xếp các hàng", "Sort the rows"], ["Hàm sắp xếp có sẵn làm hết việc.", "The built-in sort does the rest."], { V: Z, k: 0, lines: [2, 3, 4] });
    end([`<b>${answer}</b>.`, `<b>${answer}</b>.`], ["Đếm n phiếu của m đội, rồi xếp m hàng: <b>O(n · m + m² log m)</b>.", "Count n ballots of m teams, then sort m rows: <b>O(n · m + m² log m)</b>."], ["Luật nhiều tầng \"hòa thì xét tiếp\"? Gom thành <b>một khóa</b> rồi sắp xếp một lần.", "Rules like \"if tied, look further\"? Pack them into <b>one key</b> and sort once."], { V: F, k: B.length, so: 1, lines: [2] });
    return { answer, steps, B: sm ? B : [], tm, od, m, sm, answer };
  },

  draw(st, g, { B, tm, od, m, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều phiếu để vẽ)", "(too many ballots to draw)"]); else { chips("b", B, (v, i) => (st.b === i ? "g1!" : i < st.k ? "soft" : "g0"), { size: 14.5, h: 27 }); y += 6; const sw = 48, u = Math.min(52, (W - sw - 12) / m), h = 36, x0 = W / 2 - (m * u + sw) / 2 + sw; for (let p = 0; p < m; p++) g.text("c" + p, x0 + (p + 0.5) * u, y + 8, g.t([p ? String(p + 1) : m < 5 ? "hạng 1" : "1", p ? String(p + 1) : m < 5 ? "place 1" : "1"]), { size: 12.5, c: "soft" }); y += 20; tm.forEach((t, i) => { const q = st.so ? od.indexOf(t) : i, yy = y + (q + 0.5) * h, pi = (st.pr || []).indexOf(t), ti = (st.ti || []).includes(t); g.box("t" + t, x0 - 24, yy, 32, 30, { t, size: 16, bold: true, r: 15, c: pi === 0 ? "g2" : pi === 1 || ti ? "g1" : st.done ? "g2" : "g3", fill: "tint", on: pi >= 0 }); for (let p = 0; p < m; p++) { const v = st.V[i][p], nw = st.b != null && B[st.b][p] === t, cm = pi >= 0 && p <= st.pc; g.box("v" + t + p, x0 + (p + 0.5) * u, yy, u - 6, 29, { t: String(v), size: 15.5, bold: !!v, r: 7, c: nw ? "g1" : cm ? (p === st.pc ? (pi ? "g1" : "g2") : "soft") : ti && p === 0 ? "g1" : v ? "g0" : "line", fill: v || nw || cm ? "tint" : "pane", on: nw || (cm && p === st.pc) }); } }); y += m * h + 4; }
    if (st.done) ans(answer.length > 14 ? "✓" : answer);
    g.text("floor", 0, y, "");
  },
};
