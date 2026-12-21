class Solution:
    def countKSubsequencesWithMaxBeauty(self, s: str, k: int) -> int:
        MOD = 10**9 + 7
        freq = [0] * 26
        for ch in s:
            freq[ord(ch) - 97] += 1
        f = sorted((x for x in freq if x > 0), reverse=True)
        if k > len(f):
            return 0
        x = f[k - 1]  # smallest frequency that must be used
        ans = 1
        above = 0
        for v in f:
            if v > x:  # these letters are always chosen
                ans = ans * v % MOD
                above += 1
        ties = f.count(x)  # letters whose frequency equals x
        need = k - above  # how many of the ties we pick
        # choose which tied letters, then one occurrence of each
        comb = 1
        for i in range(need):
            comb = comb * (ties - i) // (i + 1)
        return ans * (comb % MOD) % MOD * pow(x, need, MOD) % MOD
