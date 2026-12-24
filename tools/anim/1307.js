const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1307, Verbal Arithmetic Puzzle. The sum is worked out column by column from the right, so a wrong digit is caught at the next column. Viewers play, pause, step or scrub, switch language, change speed and try random puzzles. It reads like a backtracking search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["TO", "GO"], "OUT"] },
    send: { name: ["SEND + MORE", "SEND + MORE"], input: [["SEND", "MORE"], "MONEY"] },
    no: { name: ["Không có lời giải", "No solution"], input: [["AB", "AC"], "AD"] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), a = 10 + R(90), b = Math.random() < 0.5 ? 10 + R(90) : 1 + R(9), nums = [a, b, a + b].map(String), abc = "ABCDEGHIKLMNOPRSTUVY".split("").sort(() => Math.random() - 0.5), m = {}; let z = nums.map((x) => x.split("").map((d) => (m[d] ??= abc.pop())).join("")); if (Math.random() < 0.3) z[2] = z[2].split("").reverse().join(""); return [z.slice(0, 2), z[2]]; },
  code: [
    ["def dfs(cột, dòng, tổng):              # tổng bắt đầu bằng số nhớ", "def dfs(col, row, total):              # total starts as the carry"],
    ["    if hết cột: return tổng == 0", "    if no column left: return total == 0"],
    ["    if hết các từ:", "    if every word is done:"],
    ["        chữ kết quả phải là tổng % 10, không được thì return False", "        the result letter must be total % 10, else return False"],
    ["        return dfs(cột + 1, 0, tổng // 10)", "        return dfs(col + 1, 0, total // 10)"],
    ["    if chữ đã có số: return dfs(cột, dòng + 1, tổng + số)", "    if letter has a digit: return dfs(col, row + 1, total + digit)"],
    ["    for d in các số còn trống:", "    for d in unused digits:"],
    ["        chữ = d; nếu dfs(cột, dòng + 1, tổng + d): return True", "        letter = d; if dfs(col, row + 1, total + d): return True"],
    ["        bỏ d khỏi chữ                  # quay lui", "        clear the letter               # backtrack"],
  ],

  record([words, result]) {
    const cols = result.length, letters = [...new Set([...words, result].join(""))], k = letters.length, lead = new Set([...words, result].filter((w) => w.length > 1).map((w) => w[0])), mx = Math.max(...words.map((w) => w.length));
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), num = (x) => { const t = String(x).replace(/\B(?=(\d{3})+$)/g, "_"); return [t.replace(/_/g, "\u00a0"), t.replace(/_/g, ",")]; };
    let full = 1; for (let i = 0; i < k; i++) full *= 10 - i;
    const dig = {}, used = Array(10).fill(null), picks = [], carries = [0], ev = [], path = []; let tries = 0, count = 0, good = null;
    const note = (col, total, kind) => { count++; const e = { col, total, kind, dig: { ...dig }, picks: picks.filter((p) => p[1] === col).map((p) => p[0]), carries: carries.slice(0, col + 1), i: count - 1 }; if (kind === "used") e.by = used[total % 10]; if (ev.length < 400) ev.push(e); else ev[399] = e; return e; };
    const dfs = (col, row, total) => {
      if (col === cols) { if (total === 0) { good = path.slice(); return true; } note(col, total, "left"); return false; }
      if (row === words.length) { const ch = result[cols - 1 - col], d = total % 10, c = Math.floor(total / 10); if (ch in dig) { if (dig[ch] !== d) { note(col, total, "clash"); return false; } const e = note(col, total, "match"); path.push(e); carries[col + 1] = c; if (dfs(col + 1, 0, c)) return true; path.pop(); return false; }
        if (used[d]) { note(col, total, "used"); return false; } if (d === 0 && lead.has(ch)) { note(col, total, "zero"); return false; }
        dig[ch] = d; used[d] = ch; const e = note(col, total, "new"); path.push(e); carries[col + 1] = c; if (dfs(col + 1, 0, c)) return true; path.pop(); delete dig[ch]; used[d] = null; return false; }
      const w = words[row]; if (col >= w.length) return dfs(col, row + 1, total); const ch = w[w.length - 1 - col]; if (ch in dig) return dfs(col, row + 1, total + dig[ch]);
      for (let d = lead.has(ch) ? 1 : 0; d < 10; d++) { if (used[d]) continue; tries++; dig[ch] = d; used[d] = ch; picks.push([ch, col]); if (dfs(col, row + 1, total + d)) return true; picks.pop(); delete dig[ch]; used[d] = null; } return false; };
    const fits = mx <= cols && cols <= mx + 1, ok = fits && dfs(0, 0, 0), fin = { ...dig };
    if (k <= 5) { const m = {}, u = Array(10).fill(false), val = (w) => [...w].reduce((t, c) => t * 10 + m[c], 0), go = (i) => { if (i === k) return words.reduce((t, w) => t + val(w), 0) === val(result); for (let d = lead.has(letters[i]) ? 1 : 0; d < 10; d++) if (!u[d]) { u[d] = true; m[letters[i]] = d; const r = go(i + 1); u[d] = false; if (r) return true; } return false; }; if (go(0) !== ok) throw new Error(`trying all assignments gives ${!ok}`); }
    if (ok) { const val = (w) => +[...w].map((c) => fin[c]).join(""); if (words.reduce((t, w) => t + val(w), 0) !== val(result)) throw new Error("the digits do not add up"); }

    push(0, ["Mỗi chữ là một chữ số", "Each letter is a digit"], ["Chữ khác nhau là <b>số khác nhau</b>, chữ đứng đầu <b>khác 0</b>. Có cách thay nào để phép cộng <b>đúng</b> không?", "Different letters are <b>different digits</b>, and a leading letter is <b>not 0</b>. Can the sum be made <b>true</b>?"], { dig: {} });
    push(1, ["Thử hết mọi cách thay?", "Try every assignment?"], [`${k} chữ thì có tới <b>${num(full)[0]}</b> cách thay${k < 10 ? ", 10 chữ là <b>3 628 800</b>" : ""}. Phần lớn đã sai ngay từ <b>hàng đơn vị</b>.`, `${k} letters allow up to <b>${num(full)[1]}</b> assignments${k < 10 ? ", and 10 letters <b>3,628,800</b>" : ""}. Most are already wrong in the <b>units column</b>.`], { dig: {} });
    push(2, ["Cộng từng cột từ phải", "Add column by column"], fits ? ["Làm như cộng tay: chỉ chọn số cho <b>các chữ trong cột</b>. Chữ ở dòng kết quả thì <b>bị ép</b>, khỏi phải thử.", "Add as you would by hand: pick digits only for <b>the letters of this column</b>. The result letter is <b>forced</b>, never tried."] : [`Trước hết so độ dài: kết quả dài ${cols}, từ dài nhất ${mx}. <b>Không thể khớp</b>, khỏi phải thử.`, `First compare lengths: the result has ${cols}, the longest word ${mx}. They <b>cannot match</b>, so nothing is tried.`], { dig: {}, col: fits ? 0 : undefined, lines: fits ? [0, 6, 7] : [] });
    const show = (e) => { const c = e.col, d = e.total % 10, nc = Math.floor(e.total / 10), ch = result[cols - 1 - c], inCol = words.filter((w) => c < w.length).map((w) => e.dig[w[w.length - 1 - c]]), parts = [...inCol, ...(e.carries[c] ? [e.carries[c]] : [])], pk = e.picks.map((p) => `${p} = ${e.dig[p]}`).join(", ");
      const base = pk ? [`Thử <b>${pk}</b>. `, `Try <b>${pk}</b>. `] : inCol.length ? ["Các chữ ở đây <b>đã có số</b>. ", "The letters here <b>already have digits</b>. "] : ["Chỉ còn <b>số nhớ</b>. ", "Only the <b>carry</b> is left. "], bad = !["new", "match"].includes(e.kind);
      const t = { new: [`Kết quả viết ${d}, nên <b>${ch} buộc phải là ${d}</b>.`, `The result digit is ${d}, so <b>${ch} must be ${d}</b>.`], match: [`Cần viết ${d}, mà ${ch} <b>đúng là ${d}</b>. Khớp.`, `The digit must be ${d}, and ${ch} <b>is ${d}</b>. It fits.`], clash: [`Cần viết ${d}, nhưng <b>${ch} đang là ${e.dig[ch]}</b>. Quay lui.`, `The digit must be ${d}, but <b>${ch} is ${e.dig[ch]}</b>. Go back.`], used: [`Cần ${ch} = ${d}, nhưng <b>${d} đã là của ${e.by}</b>. Quay lui.`, `${ch} must be ${d}, but <b>${d} belongs to ${e.by}</b>. Go back.`], zero: [`Cần ${ch} = 0, nhưng <b>chữ đứng đầu phải khác 0</b>. Quay lui.`, `${ch} must be 0, but <b>a leading letter cannot be 0</b>. Go back.`], left: [`Hết cột mà <b>vẫn còn nhớ ${e.total}</b>. Quay lui.`, `No column is left, yet <b>${e.total} is still carried</b>. Go back.`] }[e.kind];
      push(2, e.kind === "left" ? ["Còn thừa số nhớ", "A carry is left over"] : [`Cột ${c + 1} từ phải: ${bad ? "sai" : "được"}`, `Column ${c + 1} from the right: ${bad ? "wrong" : "fine"}`], e.kind === "left" ? t : [base[0] + t[0], base[1] + t[1]], { dig: e.dig, col: Math.min(c, cols - 1), carries: e.carries, need: bad && e.kind !== "left" ? d : undefined, bad, ch, calc: e.kind === "left" ? undefined : [{ t: parts.length > 1 ? `${parts.join(" + ")} = ${e.total}` : String(e.total), c: bad ? "red" : "g1" }, { t: [`viết ${d}, nhớ ${nc}`, `write ${d}, carry ${nc}`], c: bad ? "red" : "g2" }], lines: e.kind === "left" ? [1] : bad ? [2, 3, 8] : [2, 3, 4] }); };
    if (count <= 11) ev.forEach(show); else { const cap = 5; ev.slice(0, cap).forEach(show); const rest = (good || []).filter((e) => e.i >= cap), hid = count - cap - rest.length, l = ev[Math.min(count, 400) - 1 - (good ? rest.length : 0)];
      push(2, ["Sai thì đổi số khác", "Wrong, so try another digit"], [`Cứ vậy <b>thêm ${num(hid)[0]} lần</b> kiểm tra cột. Mỗi lần sai chỉ bỏ <b>số vừa chọn</b>, các cột đã đúng giữ nguyên.`, `The same goes on for <b>${num(hid)[1]} more</b> column checks. Each miss drops only <b>the last choice</b>; finished columns stay.`], { dig: (rest.length ? rest[0] : ev[0]).dig && Object.fromEntries(Object.entries((good || []).filter((e) => e.i < cap).at(-1)?.dig || {})), carries: (good || []).filter((e) => e.i < cap).at(-1)?.carries, lines: [6, 7, 8] }); rest.forEach(show); }
    const E = { dig: ok ? fin : {}, end: ok, carries: ok ? good.at(-1).carries : undefined }, eq = (z) => [...z].map((c) => fin[c]).join("");
    push(3, ok ? ["Kết quả: true", "Result: true"] : ["Kết quả: false", "Result: false"], ok ? [`<b>${words.map(eq).join(" + ")} = ${eq(result)}</b>. Hết cột, không còn nhớ, nên phép cộng đúng.`, `<b>${words.map(eq).join(" + ")} = ${eq(result)}</b>. No column and no carry are left, so the sum is true.`] : fits ? ["Đã thử hết mà <b>không cách nào</b> qua được mọi cột.", "Everything was tried and <b>nothing</b> gets through every column."] : ["Độ dài đã không khớp nên <b>không có cách nào</b>.", "The lengths already rule it out, so there is <b>no way</b>."], { ...E, lines: fits ? [1] : [] });
    push(3, ["Chi phí", "Cost"], [`Ở đây chỉ chọn số <b>${num(tries)[0]} lần</b>, so với ${num(full)[0]} cách thay. Xấu nhất vẫn là 10!, nhưng <b>sai là bỏ sớm</b>.`, `Only <b>${num(tries)[1]} digit ${tries === 1 ? "choice" : "choices"}</b> here, against ${num(full)[1]} assignments. The worst case is still 10!, but <b>misses are cut early</b>.`], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi quay lui, hãy chọn <b>thứ tự gán</b> sao cho kiểm tra được <b>càng sớm càng tốt</b>.", "When backtracking, pick an <b>order of choices</b> that lets you check <b>as early as possible</b>."], E);
    return { answer: ok, steps, words, result, letters, cols };
  },

  draw(st, g, { words, result, letters, cols }) {
    const { W } = g, side = W > 640, R = Math.min(words.length, 5), C = Math.min(cols, 7), cw = Math.min(58, (W - 60) / C), rh = Math.min(50, 250 / (R + 1)), h = rh - 6, x0 = W / 2 + ((C - 1) * cw) / 2 + 10, X = (c) => x0 - c * cw, top = 40, yr = top + R * rh + 10 + h / 2, d = st.dig;
    const cell = (key, ch, c, y, res) => { const v = d[ch], act = st.col === c, bad = st.bad && res && act; g.box("b" + key, X(c), y, cw - 8, h, { t: v === undefined ? ch : "", size: 20, bold: true, c: bad ? "red" : act ? "g1" : v !== undefined ? (st.end ? "g2" : "g0") : "soft", fill: v !== undefined || act ? "tint" : "pane", on: act, r: 5, layer: 1 }); if (v !== undefined) { g.text("d" + key, X(c) + 6, y, String(v), { size: 21, bold: true, c: "ink", layer: 2 }); g.text("l" + key, X(c) - 11, y - h / 2 + 12, ch, { size: 14, c: "ink", layer: 2 }); } };
    for (let r = 0; r < R; r++) { const w = words[r]; for (let c = 0; c < Math.min(w.length, C); c++) cell(`${r}_${c}`, w[w.length - 1 - c], c, top + r * rh + h / 2, false); if (r === R - 1) g.text("plus", X(C - 1) - cw / 2 - 12, top + r * rh + h / 2, "+", { size: 22, bold: true }); }
    g.line("sum", X(C - 1) - cw / 2 - 4, top + R * rh + 2, X(0) + cw / 2, top + R * rh + 2, { c: "ink", w: 2 });
    for (let c = 0; c < C; c++) cell("r_" + c, result[cols - 1 - c], c, yr, true);
    for (let c = 1; c < C; c++) if (st.carries?.[c]) g.text("m" + c, X(c), 22, [`nhớ ${st.carries[c]}`, `+${st.carries[c]}`], { size: 14, bold: true, c: "g3" });
    const y = yr + h / 2 + 44, m = Math.min(letters.length, 10), tw = Math.min(48, (W - 4) / m); letters.slice(0, 10).forEach((ch, i) => { const x = W / 2 + (i - (m - 1) / 2) * tw, v = d[ch]; g.text("k" + ch, x, y - 24, ch, { size: 15, bold: true, c: "ink" }); g.box("t" + ch, x, y, tw - 6, 28, { t: v === undefined ? "?" : String(v), size: 17, bold: true, c: v === undefined ? "soft" : st.end ? "g2" : "g0", fill: v === undefined ? "pane" : "tint", r: 4 }); });
    g.text("floor", 0, y + 16, "");
  },
};
