class Solution:
    def isItPossible(self, word1: str, word2: str) -> bool:
        c1 = [0] * 26
        c2 = [0] * 26
        for ch in word1:
            c1[ord(ch) - 97] += 1
        for ch in word2:
            c2[ord(ch) - 97] += 1
        d1 = sum(1 for v in c1 if v)
        d2 = sum(1 for v in c2 if v)
        for a in range(26):
            if not c1[a]:
                continue
            for b in range(26):
                if not c2[b]:
                    continue
                if a == b:
                    # swapping equal letters changes nothing
                    if d1 == d2:
                        return True
                    continue
                # word1 gives a and gets b; word2 gives b and gets a
                n1 = d1 - (c1[a] == 1) + (c1[b] == 0)
                n2 = d2 - (c2[b] == 1) + (c2[a] == 0)
                if n1 == n2:
                    return True
        return False
