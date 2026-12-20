from typing import List


class Solution:
    def prisonAfterNDays(self, cells: List[int], n: int) -> List[int]:
        # Pack the 8 cells into one byte: bit i is cell i.
        state = 0
        for i, c in enumerate(cells):
            state |= c << i

        def step(s: int) -> int:
            # Cell i becomes 1 when cells i-1 and i+1 are equal; the two ends become 0.
            return ~((s << 1) ^ (s >> 1)) & 0x7E

        seen = {}  # state -> days still left when we first saw it
        skipped = False
        while n > 0:
            if not skipped and state in seen:
                n %= seen[state] - n  # jump over whole cycles
                skipped = True
                if n == 0:
                    break
            seen[state] = n
            state = step(state)
            n -= 1
        return [(state >> i) & 1 for i in range(8)]
