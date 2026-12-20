class Solution:
    def distinctSubseqII(self, s: str) -> int:
        MOD = 10**9 + 7
        end = [0] * 26  # end[c] = distinct non-empty subsequences ending with letter c
        total = 0  # sum of end[]
        for ch in s:
            c = ord(ch) - 97
            # every distinct subsequence so far (plus the empty one) extended by ch
            new = (total + 1) % MOD
            total = (total - end[c] + new) % MOD
            end[c] = new
        return total
