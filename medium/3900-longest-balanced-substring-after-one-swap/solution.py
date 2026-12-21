from bisect import bisect_left


class Solution:
    def longestBalanced(self, s: str) -> int:
        n = len(s)
        ones = s.count("1")
        zeros = n - ones
        # prefix balance (ones minus zeros); positions[v + n] = indexes with balance v, increasing
        positions = [[] for _ in range(2 * n + 1)]
        bal = 0
        positions[n].append(0)
        pref = [0]
        for i, ch in enumerate(s, 1):
            bal += 1 if ch == "1" else -1
            pref.append(bal)
            positions[bal + n].append(i)

        def earliest(target, r, max_len):
            # smallest l < r with pref[l] == target and r - l <= max_len, or None
            idx = target + n
            if idx < 0 or idx > 2 * n:
                return None
            lst = positions[idx]
            j = bisect_left(lst, r - max_len)
            if j < len(lst) and lst[j] < r:
                return lst[j]
            return None

        best = 0
        for r in range(1, n + 1):
            # already balanced
            l = earliest(pref[r], r, n)
            if l is not None:
                best = max(best, r - l)
            # one extra '1': swap it with a '0' outside, needs length <= 2 * zeros
            l = earliest(pref[r] - 2, r, 2 * zeros)
            if l is not None:
                best = max(best, r - l)
            # one extra '0': swap it with a '1' outside, needs length <= 2 * ones
            l = earliest(pref[r] + 2, r, 2 * ones)
            if l is not None:
                best = max(best, r - l)
        return best
