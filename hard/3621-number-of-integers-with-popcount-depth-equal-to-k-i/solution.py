from math import comb


class Solution:
    def popcountDepth(self, n: int, k: int) -> int:
        if k == 0:
            return 1  # only x = 1 has depth 0
        # depth of every small number (a popcount is at most 64)
        depth = [0] * 65
        for v in range(2, 65):
            depth[v] = depth[bin(v).count("1")] + 1
        bits = bin(n)[2:]
        L = len(bits)

        def count_with_ones(c: int) -> int:
            # how many x in [1, n] have exactly c set bits
            total, ones = 0, 0
            for i, b in enumerate(bits):
                if b == "1":
                    rest = L - i - 1
                    need = c - ones
                    if 0 <= need <= rest:
                        total += comb(rest, need)
                    ones += 1
            if ones == c:
                total += 1  # n itself
            return total

        ans = 0
        for c in range(1, L + 1):
            if depth[c] == k - 1:
                ans += count_with_ones(c)
        if k == 1:
            ans -= 1  # x = 1 has popcount 1 but its own depth is 0
        return ans
