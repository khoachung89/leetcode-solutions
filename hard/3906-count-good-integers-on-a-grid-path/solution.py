class Solution:
    def countGoodIntegersOnPath(self, l: int, r: int, directions: str) -> int:
        # Cells of the 4 x 4 grid (row-major index) visited by the path.
        on_path = [False] * 16
        on_path[0] = True
        row = col = 0
        for ch in directions:
            if ch == "D":
                row += 1
            else:
                col += 1
            on_path[row * 4 + col] = True

        def count_up_to(limit: int) -> int:
            """How many x in [0, limit] are good (limit >= 0)."""
            digits = [int(ch) for ch in str(limit).zfill(16)]
            free = [0] * 10  # free[v]: prefixes already below limit whose last path digit is v
            tight_last, tight_ok = 0, True  # the prefix equal to limit's prefix
            for pos in range(16):
                nxt = [0] * 10
                for last in range(10):
                    cnt = free[last]
                    if cnt == 0:
                        continue
                    if on_path[pos]:
                        for d in range(last, 10):
                            nxt[d] += cnt
                    else:
                        nxt[last] += 10 * cnt
                if tight_ok:
                    for d in range(digits[pos]):  # leave the tight prefix here
                        if not on_path[pos]:
                            nxt[tight_last] += 1
                        elif d >= tight_last:
                            nxt[d] += 1
                    if on_path[pos]:
                        if digits[pos] >= tight_last:
                            tight_last = digits[pos]
                        else:
                            tight_ok = False
                free = nxt
            return sum(free) + (1 if tight_ok else 0)

        return count_up_to(r) - count_up_to(l - 1)
