class Solution:
    def hasMatch(self, s: str, p: str) -> bool:
        star = p.index("*")
        left, right = p[:star], p[star + 1:]
        i = s.find(left)  # earliest match of the left part leaves the most room
        if i == -1:
            return False
        return s.find(right, i + len(left)) != -1
