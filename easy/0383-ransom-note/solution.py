class Solution:
    def canConstruct(self, ransomNote: str, magazine: str) -> bool:
        if len(ransomNote) > len(magazine):
            return False
        count = [0] * 26  # letters still available from the magazine
        for ch in magazine:
            count[ord(ch) - 97] += 1
        for ch in ransomNote:
            i = ord(ch) - 97
            count[i] -= 1
            if count[i] < 0:
                return False
        return True
