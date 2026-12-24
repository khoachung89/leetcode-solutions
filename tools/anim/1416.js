const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1416, Restore The Array. From the last digit back, each position adds up the ways left after every allowed first number. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a decode-ways dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["13107", 150] },
    all: { name: ["Cắt đâu cũng được", "Every cut works"], input: ["1317", 2000] },
    none: { name: ["Không cách nào", "No way at all"], input: ["1000", 10] },
  },
  random() { const n = 5 + Math.floor(Math.random() * 2); let s = String(1 + Math.floor(Math.random() * 9)); while (s.length < n) s += Math.random() < 0.2 ? "0" : String(1 + Math.floor(Math.random() * 9)); return [s, 20 + Math.floor(Math.random() * 380)]; },
  code: [
    ["dp[n] = 1        # dp[i]: số cách cắt phần từ i tới cuối", "dp[n] = 1        # dp[i]: ways to split from i to the end"],
    "for i in range(n - 1, -1, -1):",
    ["    if s[i] == '0': continue      # số không bắt đầu bằng 0", "    if s[i] == '0': continue      # no leading zero"],
    "    for j in range(i, n):",
    "        num = num * 10 + int(s[j])",
    "        if num > k: break",
    "        dp[i] += dp[j + 1]",
    "return dp[0] % (10**9 + 7)",
  ],

  record([s, k]) {
    const n = s.length, M = 1000000007, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), dp = Array(n + 1).fill(0), opts = Array(n), ways = (x) => [`${x} cách`, x === 1 ? "1 way" : `${x} ways`]; dp[n] = 1;
    for (let i = n - 1; i >= 0; i--) { opts[i] = []; if (s[i] === "0") continue; let v = 0; for (let j = i; j < n; j++) { v = v * 10 + +s[j]; if (v > k) { opts[i].push([j, String(v), false, 0]); break; } dp[i] = (dp[i] + dp[j + 1]) % M; if (n <= 10) opts[i].push([j, String(v), true, dp[j + 1]]); } }
    const ans = dp[0], small = n <= 8; let ok = []; if (n <= 12) { let z = 0; for (let m = 0; m < 1 << (n - 1); m++) { const p = [s[0]]; for (let i = 1; i < n; i++) if ((m >> (i - 1)) & 1) p.push(s[i]); else p[p.length - 1] += s[i]; if (p.every((x) => x[0] !== "0" && +x <= k)) { z++; ok.push(p); } } if (z !== ans) throw new Error(`trying every cut gives ${z}, not ${ans}`); }

    push(0, ["Khôi phục mảng số", "Restore the array"], small ? [`Các số từ 1 tới <b>${k}</b> bị viết liền thành <b>${s}</b>, mất hết dấu cách. Có bao nhiêu mảng số cho ra chuỗi này?`, `Numbers from 1 to <b>${k}</b> were written with no spaces and became <b>${s}</b>. How many arrays could have produced it?`] : [`Các số từ 1 tới <b>${k}</b> bị viết liền thành một chuỗi ${n} chữ số. Có bao nhiêu mảng số cho ra chuỗi này?`, `Numbers from 1 to <b>${k}</b> were written with no spaces, giving ${n} ${n === 1 ? "digit" : "digits"}. How many arrays could have produced it?`], {});
    push(1, ["Thử mọi chỗ cắt?", "Try every cut?"], [`Giữa hai chữ số có thể cắt hoặc không${small && n > 1 ? `: ở đây là <b>${2 ** (n - 1)} cách</b>` : ""}. Thêm một chữ số là <b>gấp đôi</b>, mà chuỗi có thể dài 100 000.`, `Between two digits you may cut or not${small && n > 1 ? `: <b>${2 ** (n - 1)} options</b> here` : ""}. One more digit <b>doubles</b> that, and there can be 100,000.`], { gaps: true });
    push(2, ["Hỏi về số đầu tiên", "Ask about the first number"], ["Chọn xong số đầu tiên thì phần còn lại là <b>bài toán y hệt nhưng ngắn hơn</b>. Tính từ cuối về đầu, chuỗi rỗng có <b>1 cách</b>.", "Once the first number is chosen, the rest is <b>the same problem, only shorter</b>. Work from the end; an empty rest has <b>1 way</b>."], { from: n, lines: [0] });
    if (small) for (let i = n - 1; i >= 0; i--) { const o = opts[i], good = o.filter((x) => x[2]), bad = o.find((x) => !x[2]); push(2, [`Từ chữ số ${s[i]}: ${ways(dp[i])[0]}`, `From digit ${s[i]}: ${ways(dp[i])[1]}`], s[i] === "0" ? ["Không số nào <b>bắt đầu bằng 0</b>, nên ghi 0 cách.", "No number <b>starts with 0</b>, so there are 0 ways."] : [`Số đầu tiên có thể là ${good.length ? `<b>${good.map((x) => x[1]).join(", ")}</b>` : "<b>không số nào</b>"}. ${bad ? `Tới ${bad[1]} thì <b>vượt ${k}</b>, dừng.` : "Cộng số cách của phần còn lại."}`, `The first number can be ${good.length ? `<b>${good.map((x) => x[1]).join(", ")}</b>` : "<b>nothing</b>"}. ${bad ? `At ${bad[1]} it <b>passes ${k}</b>, so stop.` : "Add the ways of what remains."}`], { from: i, i, calc: good.length > 1 ? [{ t: `${good.map((x) => x[3]).join(" + ")} = ${dp[i]}`, c: "g2" }] : [], lines: s[i] === "0" ? [1, 2] : bad ? [1, 3, 4, 5, 6] : [1, 3, 4, 6] }); }
    else push(2, ["Lùi dần về đầu", "Back to the start"], ["Mỗi chỗ chỉ thử vài độ dài, vì số quá dài sẽ vượt giới hạn.", "Each position tries only a few lengths, since a long number passes the limit."], { lines: [1, 2, 3, 4, 5, 6] });
    const E = small ? { from: 0, win: true, list: ok.slice(0, 4), more: ok.length - 4 } : {};
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], ans ? [`Có <b>${ans}</b> mảng số viết liền ra chuỗi này.`, `<b>${ans}</b> ${ans === 1 ? "array writes" : "arrays write"} out to this string.`] : ["<b>Không mảng nào</b> viết liền ra chuỗi này.", "<b>No array</b> writes out to this string."], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], [`Mỗi chỗ thử tối đa số chữ số của ${k}: <b>n × ${String(k).length}</b> bước.`, `Each position tries at most as many lengths as ${k} has digits: <b>n × ${String(k).length}</b> steps.`], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm cách cắt chuỗi? Cố định <b>miếng đầu tiên</b>, rồi cộng số cách của phần còn lại.", "Counting ways to cut a string? Fix <b>the first piece</b> and add up the ways for the rest."], E);
    return { answer: ans, steps, s, n, k, dp, opts, small };
  },

  draw(st, g, { s, n, k, dp, opts, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`chuỗi ${n} chữ số`, `a string of ${n} digits`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = side ? 110 : 64, u = Math.min(side ? 66 : 48, (W - lab - 4) / (n + 1)), x0 = (W - lab - u * (n + 1)) / 2 + lab, X = (i) => x0 + (i + 0.5) * u, y1 = 26, y2 = 82;
    g.text("ls", x0 - 10, y1, ["chuỗi", "string"], { size: 14, a: "end" }); if (st.from !== undefined) g.text("ld", x0 - 10, y2, ["số cách", "ways"], { size: 14, a: "end" });
    const reach = st.i !== undefined ? opts[st.i].filter((o) => o[2]).at(-1)?.[0] ?? -1 : -1; [...s].forEach((c, i) => { const now = i === st.i, in_ = st.i !== undefined && i >= st.i && i <= reach, zero = now && c === "0"; g.box("s" + i, X(i), y1, u - 6, 40, { t: c, size: 20, bold: true, c: zero ? "red" : in_ ? "g1" : "soft", fill: zero || in_ ? "tint" : "pane", on: now, dim: st.i !== undefined && i < st.i, r: 6 }); if (st.gaps && i) g.line("q" + i, X(i) - u / 2, y1 - 25, X(i) - u / 2, y1 + 25, { c: "red", w: 2, dash: true, layer: 2 }); });
    if (st.from !== undefined) for (let i = 0; i <= n; i++) { const kn = i >= st.from, now = i === st.i, fin = st.win && i === 0, src = st.i !== undefined && opts[st.i].some((o) => o[2] && o[0] + 1 === i); g.box("d" + i, X(i), y2, u - 6, 34, { t: kn ? String(dp[i]) : "", size: 16, bold: now || fin, c: now || fin ? "g2" : src ? "g0" : "soft", fill: now || fin || src ? "tint" : "pane", on: now || fin, r: 5 }); }
    if (st.i !== undefined) opts[st.i].slice(0, 5).forEach(([j, v, ok, w], r) => { const y = 142 + r * 36; g.box("o" + r, W / 2, y, Math.min(W - 8, 340), 30, { c: ok ? "g1" : "red", fill: ok ? "pane" : "none", dash: !ok, r: 6 }); const rest = s.slice(j + 1); g.text("ot" + r, W / 2, y, ok ? [`${v} | ${rest || "hết"}: ${w} cách`, `${v} | ${rest || "end"}: ${w} ${w === 1 ? "way" : "ways"}`] : [`${v} > ${k}`, `${v} > ${k}`], { size: 16, c: ok ? "ink" : "red", layer: 2 }); });
    if (st.list) { st.list.forEach((p, r) => g.text("a" + r, W / 2, 142 + r * 30, "[" + p.join(", ") + "]", { size: 17, bold: true, c: "g2" })); if (st.more > 0) g.text("am", W / 2, 142 + st.list.length * 30, [`và ${st.more} mảng nữa`, `and ${st.more} more`], { size: 14 }); }
    g.text("floor", 0, 292, "");
  },
};
