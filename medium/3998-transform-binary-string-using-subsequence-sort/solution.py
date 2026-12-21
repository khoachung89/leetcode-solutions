from typing import List


class Solution:
    def transformStr(self, s: str, strs: List[str]) -> List[bool]:
        n = len(s)
        ones = s.count("1")
        prefix = [0] * (n + 1)  # ones in s[:i]
        for i, c in enumerate(s):
            prefix[i + 1] = prefix[i] + (c == "1")

        def check(t: str) -> bool:
            # Sorting a subsequence only moves 1s to the right. t is reachable iff it has the same
            # number of 1s and no prefix of t holds more 1s than the same prefix of s.
            need = ones - t.count("1")
            free = t.count("?")
            if need < 0 or need > free:
                return False
            # Put the needed 1s on the last question marks: that keeps every prefix count lowest.
            skip = free - need  # the first `skip` question marks become 0
            have = 0
            for i, c in enumerate(t):
                if c == "?":
                    if skip > 0:
                        skip -= 1
                    else:
                        have += 1
                elif c == "1":
                    have += 1
                if have > prefix[i + 1]:
                    return False
            return True

        return [check(t) for t in strs]
