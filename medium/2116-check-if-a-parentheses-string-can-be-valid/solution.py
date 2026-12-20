class Solution:
    def canBeValid(self, s: str, locked: str) -> bool:
        n = len(s)
        if n % 2 == 1:
            return False
        # Left to right: every prefix needs enough '(' or free cells to cover its locked ')'.
        bal = 0
        for i in range(n):
            if locked[i] == "0" or s[i] == "(":
                bal += 1
            else:
                bal -= 1
                if bal < 0:
                    return False
        # Right to left: every suffix needs enough ')' or free cells to cover its locked '('.
        bal = 0
        for i in range(n - 1, -1, -1):
            if locked[i] == "0" or s[i] == ")":
                bal += 1
            else:
                bal -= 1
                if bal < 0:
                    return False
        return True
