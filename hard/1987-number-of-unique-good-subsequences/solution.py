class Solution:
    def numberOfUniqueGoodSubsequences(self, binary: str) -> int:
        MOD = 10**9 + 7
        # end0 / end1: distinct subsequences that start with '1' and end with '0' / '1'
        end0 = end1 = 0
        has_zero = 0
        for c in binary:
            if c == "1":
                # append '1' to every one of them, plus the new subsequence "1"
                end1 = (end0 + end1 + 1) % MOD
            else:
                end0 = (end0 + end1) % MOD
                has_zero = 1
        return (end0 + end1 + has_zero) % MOD
