const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1958, Check if Move is Legal. From the new piece, walk in each of the eight directions over the opponent's pieces. The move is legal as soon as one walk passes at least one of them and stops on your own colour. Viewers play, pause, step or scrub, switch language, change speed and try random boards and moves.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[".",".",".",".",".",".",".","."],["W",".",".",".",".",".",".","."],[".","W",".",".",".",".",".","."],[".",".","W","W","B",".",".","."],[".",".",".",".","W","W","B","."],[".",".",".",".",".",".","W","."],[".",".","B",".",".",".",".","."],[".",".",".",".",".",".",".","."]], 4, 3, "B"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[".",".",".","B",".",".",".","."],[".",".",".","W",".",".",".","."],[".",".",".","W",".",".",".","."],[".",".",".","W",".",".",".","."],["W","B","B",".","W","W","W","B"],[".",".",".","B",".",".",".","."],[".",".",".","B",".",".",".","."],[".",".",".","W",".",".",".","."]], 4, 3, "B"] },
    ex1: { name: ["Không hướng nào được", "No direction works"], input: [[[".",".",".",".",".",".",".","."],["W",".",".",".",".",".",".","."],[".","W",".",".",".",".",".","."],[".",".","W","W","B",".",".","."],[".",".",".",".","W","W",".","."],[".",".",".",".",".",".","W","."],[".",".","B",".",".",".",".","."],[".",".",".",".",".",".",".","."]], 4, 3, "B"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const p = r(0, 2), b = arr(8, () => arr(8, () => (r(0, 3) < p ? "." : "BW"[r(0, 1)]))), i = r(0, 7), j = r(0, 7); b[i][j] = "."; return [b, i, j, "BW"[r(0, 1)]];
  },
  code: [
    ["với mỗi hướng trong 8 hướng:", "for each of the 8 directions:"],
    ["    đi từ ô mới, bước qua các quân của đối phương", "    walk from the new square over the opponent’s pieces"],
    ["    dừng ở ô đầu tiên không phải quân đối phương", "    stop at the first square that isn’t the opponent’s"],
    ["    đã qua ít nhất 1 quân và dừng ở quân mình:     trả về đúng", "    passed at least 1 and stopped on your own colour:     return true"],
    ["trả về sai", "return false"],
  ],

  record([B, R, C, me]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = []; let answer = false; const nm = { "-1-1": ["chéo lên trái", "up-left"], "-10": ["lên", "up"], "-11": ["chéo lên phải", "up-right"], "0-1": ["sang trái", "left"], "01": ["sang phải", "right"], "1-1": ["chéo xuống trái", "down-left"], "10": ["xuống", "down"], "11": ["chéo xuống phải", "down-right"] }; for (const dr of [-1, 0, 1]) for (const dc of [-1, 0, 1]) { if (!dr && !dc) continue; if (answer) continue; let r = R + dr, c = C + dc; const P = []; const inb = () => r >= 0 && r < 8 && c >= 0 && c < 8; while (inb() && B[r][c] !== "." && B[r][c] !== me) { P.push([r, c]); r += dr; c += dc; } const ok = P.length > 0 && inb() && B[r][c] === me, why = ok ? 0 : !inb() ? 1 : B[r][c] === "." ? 2 : 3; D.push({ dr, dc, P, e: inb() ? [r, c] : null, ok, why, nm: nm[`${dr}${dc}`] }); if (ok) answer = true; }
    const col = me === "B" ? ["đen", "black"] : ["trắng", "white"], op = me === "B" ? ["trắng", "white"] : ["đen", "black"]; const w3 = D.find((d) => d.why === 3), good = D.find((d) => d.ok);
    push(0, [`Đặt quân ${col[0]} vào đây được không?`, `May ${col[1]} play here?`], [`Hợp lệ khi theo một hướng, các quân ${op[0]} liền nhau bị <b>kẹp giữa hai quân ${col[0]}</b>: quân mới và một quân có sẵn.`, `Legal when, in some direction, a run of ${op[1]} is <b>caught between two ${col[1]}</b> pieces: the new one and one already there.`], {});
    push(0, answer ? ["Hợp lệ", "Legal"] : ["Không hợp lệ", "Not legal"], answer ? [`Hướng ${good.nm[0]} kẹp được ${good.P.length} quân ${op[0]}.`, `The direction ${good.nm[1]} catches ${good.P.length} ${op[1]}.`] : ["Không hướng nào kẹp được.", "No direction catches anything."], answer ? { d: good } : {});
    push(1, [`Có quân ${col[0]} cùng hàng là đủ?`, `Any ${col[1]} in line is enough?`], w3 ? [`Hướng ${w3.nm[0]} có quân ${col[0]} ngay bên cạnh, nhưng ở giữa <b>không có quân ${op[0]} nào</b>.`, `The direction ${w3.nm[1]} has a ${col[1]} right next door, but <b>nothing in between</b>.`] : [`Không: ở giữa phải <b>toàn quân ${op[0]}</b>, ít nhất một quân, và không có ô trống.`, `No: everything in between must be <b>${op[1]}</b>, at least one, with no gaps.`], w3 ? { d: w3 } : {});
    push(2, ["Từ ô mới, đi ra 8 hướng", "Walk out in 8 directions"], ["Quân mới luôn là <b>một đầu</b> của đoạn bị kẹp, nên chỉ cần xét các tia đi ra từ nó.", "The new piece is always <b>one end</b> of the run, so only the rays leaving it matter."], { all: true, lines: [0] });
    D.forEach((d) => push(2, [`Hướng ${d.nm[0]}`, `Direction ${d.nm[1]}`], d.ok ? [`Qua ${d.P.length} quân ${op[0]} rồi gặp quân ${col[0]}: <b>kẹp được</b>.`, `Past ${d.P.length} ${op[1]}, then a ${col[1]}: <b>caught</b>.`] : d.why === 1 ? [d.P.length ? `Qua ${d.P.length} quân ${op[0]} rồi <b>ra khỏi bàn cờ</b>.` : "<b>Ra khỏi bàn cờ</b> ngay.", d.P.length ? `Past ${d.P.length} ${op[1]}, then <b>off the board</b>.` : "<b>Off the board</b> at once."] : d.why === 2 ? [d.P.length ? `Qua ${d.P.length} quân ${op[0]} rồi gặp <b>ô trống</b>.` : "Ô trống ngay bên cạnh.", d.P.length ? `Past ${d.P.length} ${op[1]}, then <b>an empty square</b>.` : "An empty square right away."] : [`Gặp ngay quân ${col[0]}, <b>không kẹp được gì</b>.`, `A ${col[1]} at once, so <b>nothing is caught</b>.`], { d, lines: d.ok ? [1, 2, 3] : [1, 2] }));
    end(answer ? ["Nước đi <b>hợp lệ</b>.", "The move is <b>legal</b>."] : ["Nước đi <b>không hợp lệ</b>.", "The move is <b>not legal</b>."], ["Nhiều nhất 8 hướng × 7 bước: <b>O(1)</b>.", "At most 8 directions × 7 steps: <b>O(1)</b>."], ["Đi theo hướng trên lưới? Dùng <b>danh sách (dr, dc)</b> thay vì viết 8 đoạn mã.", "Moving in directions on a grid? Use <b>a list of (dr, dc)</b>, not 8 copies of code."], answer ? { d: good, lines: [3] } : { lines: [4] });
    return { answer, steps, B, R, C, me, answer };
  },

  draw(st, g, { B, R, C, me, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const s = Math.min(31, (W - 30) / 8), X = (j) => W / 2 + (j - 3.5) * s, y0 = y + 10, Y = (i) => y0 + (i + 0.5) * s, d = st.d, inP = new Set(d ? d.P.map((p) => p.join()) : []), e = d && d.e ? d.e.join() : ""; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const key = `${i},${j}`, hit = inP.has(key), en = e === key; g.box(`q${i}_${j}`, X(j), Y(i), s - 1, s - 1, { t: "", r: 2, c: hit ? "g1" : en ? (d.ok ? "g2" : "red") : "line", fill: hit || en ? "tint" : "pane", layer: 0 }); if (B[i][j] !== ".") g.box(`p${i}_${j}`, X(j), Y(i), s - 9, s - 9, { t: B[i][j], size: 12, bold: true, r: (s - 9) / 2, c: "ink", fill: B[i][j] === "B" ? "solid" : "pane", layer: 2 }); }
    g.box("new", X(C), Y(R), s - 1, s - 1, { t: "", r: 2, c: "g3", fill: "tint", on: true, layer: 0 }); g.box("np", X(C), Y(R), s - 9, s - 9, { t: me, size: 12, bold: true, r: (s - 9) / 2, c: "g3", fill: me === "B" ? "solid" : "pane", on: true, layer: 2 });
    const ray = (key, dr, dc, len, c) => g.line(key, X(C) + dc * s * 0.4, Y(R) + dr * s * 0.4, X(C) + dc * s * len, Y(R) + dr * s * len, { c, w: 2.6, arrow: true, layer: 1 }); if (st.all) for (const dr of [-1, 0, 1]) for (const dc of [-1, 0, 1]) if (dr || dc) ray(`r${dr}${dc}`, dr, dc, 1.45, "g3"); if (d) ray("r", d.dr, d.dc, d.P.length + (d.why === 1 ? 0.75 : 0.62), d.ok ? "g2" : "red"); y = y0 + 8 * s + 12;
    if (st.done) ans(answer ? ["hợp lệ", "true"] : ["không hợp lệ", "false"]);
    g.text("floor", 0, y, "");
  },
};
