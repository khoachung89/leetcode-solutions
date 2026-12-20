class Solution:
    def countVowelPermutation(self, n: int) -> int:
        MOD = 1_000_000_007
        # number of valid strings of the current length ending in each vowel
        a = e = i = o = u = 1
        for _ in range(n - 1):
            a, e, i, o, u = (
                (e + i + u) % MOD,  # 'a' may follow 'e', 'i', 'u'
                (a + i) % MOD,      # 'e' may follow 'a', 'i'
                (e + o) % MOD,      # 'i' may follow 'e', 'o'
                i,                  # 'o' may follow 'i'
                (i + o) % MOD,      # 'u' may follow 'i', 'o'
            )
        return (a + e + i + o + u) % MOD
