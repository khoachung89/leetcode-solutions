class Solution:
    def minOperations(self, s: str) -> int:
        n = len(s)
        codes = [ord(c) - 97 for c in s]
        # Cheapest way to make two letters equal: raise the smaller one in cyclic order.
        pair_cost = [[min((a - b) % 26, (b - a) % 26) for b in range(26)] for a in range(26)]
        best = float("inf")
        for r in range(n):
            # r left rotations: the string starts at index r.
            cost = r
            if cost >= best:
                break
            for i in range(n // 2):
                cost += pair_cost[codes[(r + i) % n]][codes[(r + n - 1 - i) % n]]
                if cost >= best:
                    break
            best = min(best, cost)
        return best
