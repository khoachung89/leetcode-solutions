class Solution:
    def longestBalanced(self, s: str) -> int:
        n = len(s)
        best = 0

        # 1) one distinct letter: the longest run of equal letters
        run = 0
        for i, ch in enumerate(s):
            run = run + 1 if i > 0 and s[i - 1] == ch else 1
            best = max(best, run)

        # 2) exactly two letters x, y (the third letter z absent):
        #    equal prefix values of (cx - cy, cz) mean equal x/y counts and no z between
        for x, y, z in (("a", "b", "c"), ("a", "c", "b"), ("b", "c", "a")):
            first = {(0, 0): -1}
            cx = cy = cz = 0
            for i, ch in enumerate(s):
                if ch == x:
                    cx += 1
                elif ch == y:
                    cy += 1
                else:
                    cz += 1
                key = (cx - cy, cz)
                if key in first:
                    best = max(best, i - first[key])
                else:
                    first[key] = i

        # 3) all three letters: equal prefix values of (ca - cb, cb - cc)
        first = {(0, 0): -1}
        ca = cb = cc = 0
        for i, ch in enumerate(s):
            if ch == "a":
                ca += 1
            elif ch == "b":
                cb += 1
            else:
                cc += 1
            key = (ca - cb, cb - cc)
            if key in first:
                best = max(best, i - first[key])
            else:
                first[key] = i
        return best
