class Solution:
    def countValidSubstrings(self, s: str) -> int:
        last_a = -1  # latest 'a' so far
        ab = -1  # largest l such that s[l..r] holds "ab" as a subsequence
        abc = -1  # largest l such that s[l..r] holds "abc" as a subsequence
        total = 0
        for r, ch in enumerate(s):
            if ch == "a":
                last_a = r
            elif ch == "b":
                ab = last_a  # pair this 'b' with the latest 'a' before it
            else:
                abc = ab  # this 'c' finishes the latest "ab"
            total += r - abc  # starts abc+1 .. r avoid the subsequence
        return total
