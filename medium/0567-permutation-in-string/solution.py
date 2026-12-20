class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        k = len(s1)
        if k > len(s2):
            return False
        # need[ch] = count in s1 minus count in the current window of s2.
        need = [0] * 26
        for ch in s1:
            need[ord(ch) - 97] += 1
        for ch in s2[:k]:
            need[ord(ch) - 97] -= 1
        diff = sum(1 for v in need if v != 0)  # letters whose counts still differ
        if diff == 0:
            return True
        for i in range(k, len(s2)):
            # Slide by one: s2[i] enters the window, s2[i - k] leaves it.
            for idx, delta in ((ord(s2[i]) - 97, -1), (ord(s2[i - k]) - 97, 1)):
                if need[idx] == 0:
                    diff += 1
                need[idx] += delta
                if need[idx] == 0:
                    diff -= 1
            if diff == 0:
                return True
        return False
