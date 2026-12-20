class Solution:
    def getHint(self, secret: str, guess: str) -> str:
        bulls = 0
        cows = 0
        # balance[d] > 0: secret has unmatched d's; < 0: guess has unmatched d's.
        balance = [0] * 10
        for s, g in zip(secret, guess):
            if s == g:
                bulls += 1
                continue
            a, b = ord(s) - 48, ord(g) - 48
            if balance[a] < 0:  # guess offered this digit earlier
                cows += 1
            if balance[b] > 0:  # secret offered this digit earlier
                cows += 1
            balance[a] += 1
            balance[b] -= 1
        return f"{bulls}A{cows}B"
