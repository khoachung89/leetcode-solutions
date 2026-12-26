const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3270, Find the Key of the Numbers. Line the three numbers up at the ones place, with zeros filling the front, and keep the smallest digit in every column. Reading digits with % 10 gives those zeros for free. Viewers play, pause, step or scrub, switch language, change speed and try random triples of numbers with 1 to 4 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4271, 63, 859] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [987, 879, 798] },
    ex1: { name: ["Số 0 ở giữa", "A zero in the middle"], input: [5208, 7316, 9025] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const f = () => r(1, [99, 999, 9999, 9999][r(0, 3)]); return [f(), f(), f()];
  },
  code: [
    "def generateKey(num1, num2, num3):",
    "    key, place = 0, 1",
    "    for _ in range(4):",
    "        key += min(num1 % 10, num2 % 10, num3 % 10) * place",
    "        num1 //= 10; num2 //= 10; num3 //= 10",
    "        place *= 10",
    "    return key",
  ],

  record([a, b, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [a, b, c], P = N.map((v) => String(v).padStart(4, "0")), L = N.map(String), col = (rows, j) => Math.min(...rows.map((s) => s[j]).filter((d) => d !== undefined).map(Number));
    const plain = Number([0, 1, 2, 3].map((j) => col(P, j)).join("")), ml = Math.max(...L.map((s) => s.length)), wrongKey = Array.from({ length: ml }, (_, j) => col(L, j)), wrong = Number(wrongKey.join("")), nm = [["đơn vị", "ones"], ["chục", "tens"], ["trăm", "hundreds"], ["nghìn", "thousands"]];
    const K = ["", "", "", ""], F = [0, 1, 2, 3].map((j) => String(col(P, j)));
    push(0, ["Tìm khóa của ba số", "Find the key of three numbers"], ["Viết mỗi số đủ <b>4 chữ số</b>, thiếu thì thêm 0 ở đầu. Mỗi chữ số của khóa là chữ số <b>nhỏ nhất</b> trong cột đó.", "Write each number with <b>4 digits</b>, adding zeros in front if needed. Each digit of the key is the <b>smallest</b> in its column."], { K: [...K] });
    push(0, [`Khóa là ${plain}`, `The key is ${plain}`], [`Các cột cho ${F.join(", ")}. Bỏ số 0 ở đầu, được <b>${plain}</b>.`, `The columns give ${F.join(", ")}. Without leading zeros that is <b>${plain}</b>.`], { K: [...F] });
    push(1, wrong !== plain ? ["Quên thêm số 0 thì lệch cột", "Without the zeros the columns slip"] : ["Phải thẳng cột từ hàng đơn vị", "Columns must line up at the ones"], wrong !== plain ? [`So từ trái sang, chữ số nghìn đứng chung cột với chữ số chục: ra ${wrong}, <b>sai</b>.`, `Comparing from the left puts digits of different places in one column: it gives ${wrong}, which is <b>wrong</b>.`].map((s) => s.replace("chữ số nghìn đứng chung cột với chữ số chục", "các chữ số khác hàng đứng chung một cột")) : ["Ba số này dài bằng nhau nên so từ trái vẫn đúng. Khi độ dài khác nhau, các cột sẽ lệch.", "These three are equally long, so comparing from the left still works. With different lengths the columns slip."], { left: 1, K: Array.from({ length: 4 }, (_, j) => (j < ml ? String(wrongKey[j]) : "")), bad: wrong !== plain });
    push(1, ["Đọc từ hàng đơn vị", "Read from the ones place"], ["<b>% 10</b> lấy chữ số cuối, chia 10 thì bỏ nó đi. Số nào hết chữ số thì % 10 <b>tự cho 0</b>, đúng bằng số 0 cần thêm.", "<b>% 10</b> takes the last digit, dividing by 10 drops it. A number that has run out gives <b>0 by itself</b>, exactly the zero to add."], { K: [...K] });
    push(2, ["Khóa bắt đầu từ 0", "The key starts at 0"], ["Đi từ cột đơn vị sang trái, bốn cột.", "Go from the ones column to the left, four columns."], { K: [...K], key: 0, lines: [1] });
    let key = 0, pl = 1, M = [...N];
    for (let k = 0; k < 4; k++) { const j = 3 - k, d = M.map((v) => v % 10), m = Math.min(...d); key += m * pl; K[j] = String(m); push(2, [`Hàng ${nm[k][0]}: nhỏ nhất là ${m}`, `The ${nm[k][1]}: the smallest is ${m}`], [`Trong ${d.join(", ")} thì ${m} nhỏ nhất. Khóa cộng thêm ${m} × ${num(pl)}, thành <b>${num(key)}</b>.`, `Of ${d.join(", ")} the smallest is ${m}. Add ${m} × ${numE(pl)} to the key: <b>${numE(key)}</b>.`], { K: [...K], j, m, key, lines: [2, 3, 4, 5] }); M = M.map((v) => Math.floor(v / 10)); pl *= 10; }
    const answer = key; if (answer !== plain) throw new Error("differs");
    end([`Khóa là <b>${answer}</b>.`, `The key is <b>${answer}</b>.`], ["Luôn đúng bốn cột: <b>O(1)</b>, không cần tạo chuỗi.", "Always exactly four columns: <b>O(1)</b>, with no strings to build."], ["So chữ số theo cột thì <b>đi từ hàng đơn vị</b> bằng % 10 và chia 10: các số 0 ở đầu tự có.", "To compare digits by column, <b>go from the ones place</b> with % 10 and division by 10: the front zeros come for free."], { K: [...F], lines: [6] });
    return { answer, steps, P, L };
  },

  draw(st, g, { P, L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const rows = st.left ? L.map((s) => [0, 1, 2, 3].map((j) => s[j] ?? "")) : P.map((s) => [...s]);
    const pad = (i, j) => !st.left && j < 4 - L[i].length;
    y += 6;
    const R = table("t", rows, (v, i, j) => (v === "" ? "line~" : st.j === j ? (+v === st.m ? "g2" : "g1") + (pad(i, j) ? "~" : "") : pad(i, j) ? "line~" : "g0"), { max: 58, h: 42, side: [["số 1", "no. 1"], ["số 2", "no. 2"], ["số 3", "no. 3"]], sw: 46, size: 20, top: st.left ? undefined : [["1.000", "1,000"], "100", "10", "1"] });
    y += 8; g.line("sep", R.X(0) - R.c / 2, y, R.X(3) + R.c / 2, y, { c: "soft", w: 2 }); y += 4;
    table("k", [st.K], (v, i, j) => (v === "" ? "line" : st.bad ? "red" : st.j === undefined || st.j === j ? "g2#" : "g2"), { max: 58, h: 42, side: [["khóa", "key"]], sw: 46, size: 20 });
    note("n", st.left ? ["dồn các số về bên trái", "numbers pushed to the left"] : ["viền đứt: số 0 thêm vào", "dashed: zeros added"], { size: 13 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
