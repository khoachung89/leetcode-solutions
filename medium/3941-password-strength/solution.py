class Solution:
    def passwordStrength(self, password: str) -> int:
        score = 0
        for ch in set(password):  # each distinct character counts once
            if ch.islower():
                score += 1
            elif ch.isupper():
                score += 2
            elif ch.isdigit():
                score += 3
            else:  # one of "!@#$"
                score += 5
        return score
