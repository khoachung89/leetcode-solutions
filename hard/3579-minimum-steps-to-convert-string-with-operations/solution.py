class Solution:
    def minOperations(self, word1: str, word2: str) -> int:
        n = len(word1)

        def fix_cost(a, b):
            # replace costs 1 per wrong position; one swap repairs a pair (x->y, y->x)
            cnt = {}
            wrong = 0
            swaps = 0
            for x, y in zip(a, b):
                if x == y:
                    continue
                wrong += 1
                if cnt.get((y, x), 0) > 0:
                    cnt[(y, x)] -= 1
                    swaps += 1
                else:
                    cnt[(x, y)] = cnt.get((x, y), 0) + 1
            return wrong - swaps

        INF = float("inf")
        dp = [0] + [INF] * n  # dp[i] = cheapest way to fix word1[0..i-1]
        for i in range(1, n + 1):
            for j in range(i):
                a, b = word1[j:i], word2[j:i]
                cost = min(fix_cost(a, b), 1 + fix_cost(a[::-1], b))
                if dp[j] + cost < dp[i]:
                    dp[i] = dp[j] + cost
        return dp[n]
