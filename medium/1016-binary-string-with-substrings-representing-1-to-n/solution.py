class Solution:
    def queryString(self, s: str, n: int) -> bool:
        # Every substring that starts with '1' and is at most 30 bits long is a number
        # we can see; collect those in 1..n and check that all n of them appear.
        found = set()
        for i in range(len(s)):
            if s[i] == "0":
                continue  # leading zeros give no new numbers
            value = 0
            for j in range(i, min(i + 30, len(s))):
                value = value * 2 + (s[j] == "1")
                if value > n:
                    break
                found.add(value)
        return len(found) == n
