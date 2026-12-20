from typing import List


class Solution:
    def threeSumMulti(self, arr: List[int], target: int) -> int:
        MOD = 10**9 + 7
        cnt = [0] * 101  # values are in 0..100
        for v in arr:
            cnt[v] += 1
        total = 0
        # choose values x <= y <= z with x + y + z == target, then count index triples
        for x in range(101):
            if cnt[x] == 0:
                continue
            for y in range(x, 101):
                z = target - x - y
                if z < y:
                    break
                if z > 100 or cnt[y] == 0 or cnt[z] == 0:
                    continue
                if x == y == z:
                    c = cnt[x]
                    total += c * (c - 1) * (c - 2) // 6
                elif x == y:
                    total += cnt[x] * (cnt[x] - 1) // 2 * cnt[z]
                elif y == z:
                    total += cnt[x] * cnt[y] * (cnt[y] - 1) // 2
                else:
                    total += cnt[x] * cnt[y] * cnt[z]
        return total % MOD
