class Solution:
    def countAnagrams(self, s: str) -> int:
        MOD = 10**9 + 7
        n = len(s)
        fact = [1] * (n + 1)
        for i in range(1, n + 1):
            fact[i] = fact[i - 1] * i % MOD
        inv_fact = [1] * (n + 1)
        inv_fact[n] = pow(fact[n], MOD - 2, MOD)  # Fermat: a^(p-2) is a's inverse mod prime p
        for i in range(n, 0, -1):
            inv_fact[i - 1] = inv_fact[i] * i % MOD

        answer = 1
        for word in s.split(" "):
            # distinct arrangements of one word: len! / prod(count!)
            answer = answer * fact[len(word)] % MOD
            counts = [0] * 26
            for ch in word:
                counts[ord(ch) - 97] += 1
            for c in counts:
                answer = answer * inv_fact[c] % MOD
        return answer
