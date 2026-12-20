class Solution:
    def digitCount(self, num: str) -> bool:
        freq = [0] * 10
        for c in num:
            freq[ord(c) - 48] += 1
        # digit i of num must say how many times i appears
        return all(freq[i] == ord(c) - 48 for i, c in enumerate(num))
