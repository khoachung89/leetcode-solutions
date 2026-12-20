class Solution:
    def maxDiff(self, num: int) -> int:
        s = str(num)

        # Largest: turn the first digit that is not 9 into 9 (everywhere it occurs).
        hi = s
        for ch in s:
            if ch != "9":
                hi = s.replace(ch, "9")
                break

        # Smallest: make the leading digit 1 if it is not already; otherwise turn the
        # first later digit that is neither 0 nor 1 into 0 (it cannot be the leading digit).
        lo = s
        if s[0] != "1":
            lo = s.replace(s[0], "1")
        else:
            for ch in s[1:]:
                if ch not in "01":
                    lo = s.replace(ch, "0")
                    break

        return int(hi) - int(lo)
