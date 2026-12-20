class Solution:
    def makeStringSorted(self, s: str) -> int:
        MOD = 10**9 + 7
        n = len(s)
        fact = [1] * (n + 1)
        for i in range(1, n + 1):
            fact[i] = fact[i - 1] * i % MOD
        inv_fact = [1] * (n + 1)
        inv_fact[n] = pow(fact[n], MOD - 2, MOD)  # Fermat's little theorem
        for i in range(n, 0, -1):
            inv_fact[i - 1] = inv_fact[i] * i % MOD

        cnt = [0] * 26
        answer = 0
        # The operation count equals the rank of s among its distinct permutations.
        for i in range(n - 1, -1, -1):
            c = ord(s[i]) - 97
            cnt[c] += 1
            smaller = sum(cnt[:c])
            if smaller == 0:
                continue
            # permutations of the suffix that start with a smaller letter:
            # smaller * (len - 1)! / prod(cnt!)
            ways = smaller * fact[n - i - 1] % MOD
            for k in cnt:
                ways = ways * inv_fact[k] % MOD
            answer = (answer + ways) % MOD
        return answer
