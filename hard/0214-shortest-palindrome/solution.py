class Solution:
    def shortestPalindrome(self, s: str) -> str:
        rev = s[::-1]
        combined = s + "#" + rev  # '#' never appears in s, so a match cannot cross it
        # KMP failure function: fail[i] = length of the longest proper prefix of
        # combined[:i+1] that is also a suffix of it
        fail = [0] * len(combined)
        for i in range(1, len(combined)):
            k = fail[i - 1]
            while k > 0 and combined[i] != combined[k]:
                k = fail[k - 1]
            if combined[i] == combined[k]:
                k += 1
            fail[i] = k
        keep = fail[-1] if combined else 0  # longest palindromic prefix of s
        return rev[: len(s) - keep] + s
