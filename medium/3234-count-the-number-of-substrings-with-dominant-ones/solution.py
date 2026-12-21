from typing import List


class Solution:
    def numberOfSubstrings(self, s: str) -> int:
        n = len(s)
        zeros = [i for i, c in enumerate(s) if c == "0"]
        res = idx = 0  # zeros[idx] is the first zero at or after the start i
        for i in range(n):
            while idx < len(zeros) and zeros[idx] < i:
                idx += 1
            # no zeros: every end before the next zero works
            hi = zeros[idx] - 1 if idx < len(zeros) else n - 1
            res += max(0, hi - i + 1)
            z = 1
            # exactly z zeros: the end lies in [zeros[idx+z-1], next zero - 1]
            while idx + z - 1 < len(zeros):
                need = i + z * z + z - 1  # shortest end with ones >= z * z
                if need >= n:
                    break
                lo = max(zeros[idx + z - 1], need)
                hi = zeros[idx + z] - 1 if idx + z < len(zeros) else n - 1
                res += max(0, hi - lo + 1)
                z += 1
        return res
