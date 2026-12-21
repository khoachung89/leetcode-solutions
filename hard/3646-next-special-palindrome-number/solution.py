from bisect import bisect_right
from typing import List

MAX_LEN = 16  # every n <= 10^15 has a special number above it with at most 16 digits


def _build() -> List[int]:
    found = set()
    for mask in range(1, 1 << 9):
        digits = [d for d in range(1, 10) if mask >> (d - 1) & 1]
        if sum(digits) > MAX_LEN:
            continue
        odd = [d for d in digits if d % 2 == 1]
        if len(odd) > 1:
            continue
        middle = str(odd[0]) if odd else ""
        half_count = {d: d // 2 for d in digits if d // 2 > 0}
        half_len = sum(half_count.values())
        buf = []

        def gen():
            if len(buf) == half_len:
                h = "".join(buf)
                found.add(int(h + middle + h[::-1]))
                return
            for d in half_count:
                if half_count[d]:
                    half_count[d] -= 1
                    buf.append(str(d))
                    gen()
                    buf.pop()
                    half_count[d] += 1

        gen()
    return sorted(found)


SPECIAL = _build()


class Solution:
    def specialPalindrome(self, n: int) -> int:
        return SPECIAL[bisect_right(SPECIAL, n)]
