class Solution:
    def numOfSubsequences(self, s: str) -> int:
        total_t = s.count("T")
        l = c = t = 0          # letters seen so far
        lc = ct_base = lct = 0  # 'LC' and 'LCT' subsequences so far
        best_c = 0             # best L_before * T_after for an inserted 'C'
        for ch in s:
            best_c = max(best_c, l * (total_t - t))
            if ch == "L":
                l += 1
            elif ch == "C":
                lc += l
                c += 1
            elif ch == "T":
                lct += lc
                t += 1
        best_c = max(best_c, l * (total_t - t))
        # 'CT' subsequences: count from the right
        ct = 0
        tt = 0
        for ch in reversed(s):
            if ch == "T":
                tt += 1
            elif ch == "C":
                ct += tt
        # insert 'L' at the front, 'T' at the end, or the best 'C'
        return lct + max(ct, lc, best_c)
