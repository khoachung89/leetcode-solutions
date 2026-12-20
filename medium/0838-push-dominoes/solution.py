class Solution:
    def pushDominoes(self, dominoes: str) -> str:
        s = list(dominoes)
        n = len(s)
        # Pretend there is an 'L' before the start and an 'R' after the end:
        # neither pushes anything into the string.
        prev, prev_c = -1, "L"
        for j in range(n + 1):
            c = s[j] if j < n else "R"
            if c == ".":
                continue
            if prev_c == c:
                # Same direction on both sides: everything between falls that way.
                for i in range(prev + 1, j):
                    s[i] = c
            elif prev_c == "R" and c == "L":
                # Pushed from both sides: the halves fall inward, a middle one stays up.
                lo, hi = prev + 1, j - 1
                while lo < hi:
                    s[lo], s[hi] = "R", "L"
                    lo += 1
                    hi -= 1
            # prev_c == 'L' and c == 'R': nothing pushes the dots between them.
            prev, prev_c = j, c
        return "".join(s)
