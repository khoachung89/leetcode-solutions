from typing import List

CAP = 2 * 10**15  # anything above the largest k behaves the same


def mul(a: int, b: int) -> int:
    return CAP if a * b > CAP else a * b


class Solution:
    def permute(self, n: int, k: int) -> List[int]:
        fact = [1] * (n + 1)
        for i in range(1, n + 1):
            fact[i] = mul(fact[i - 1], i)

        def completions(odds: int, evens: int) -> int:
            return mul(fact[odds], fact[evens])

        used = [False] * (n + 1)
        odds, evens = (n + 1) // 2, n // 2
        result = []
        need = -1  # parity required next; -1 means free (first position)
        for pos in range(n):
            placed = False
            for v in range(1, n + 1):
                if used[v] or (need != -1 and v % 2 != need):
                    continue
                o = odds - (v % 2)
                e = evens - (1 - v % 2)
                # The rest must alternate starting with the other parity.
                if v % 2 == 1 and o not in (e, e - 1):
                    continue
                if v % 2 == 0 and e not in (o, o - 1):
                    continue
                count = completions(o, e)
                if k > count:
                    k -= count
                    continue
                used[v] = True
                result.append(v)
                odds, evens = o, e
                need = 1 - v % 2
                placed = True
                break
            if not placed:
                return []
        return result
