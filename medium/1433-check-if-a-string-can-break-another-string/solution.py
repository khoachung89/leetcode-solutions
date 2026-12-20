class Solution:
    def checkIfCanBreak(self, s1: str, s2: str) -> bool:
        # Counting sort over 26 letters, then compare the sorted strings position by position.
        def sorted_counts(s: str) -> list:
            cnt = [0] * 26
            for ch in s:
                cnt[ord(ch) - 97] += 1
            return cnt

        c1, c2 = sorted_counts(s1), sorted_counts(s2)
        # Walking the alphabet, prefix counts tell how many of the smallest characters each
        # sorted string holds. a[i] >= b[i] for every i  <=>  prefix1 <= prefix2 at every letter.
        p1 = p2 = 0
        s1_ge = s2_ge = True
        for i in range(26):
            p1 += c1[i]
            p2 += c2[i]
            if p1 > p2:
                s1_ge = False  # s1 has more small letters somewhere: s1 cannot dominate
            if p2 > p1:
                s2_ge = False
        return s1_ge or s2_ge
