class Solution:
    def buddyStrings(self, s: str, goal: str) -> bool:
        if len(s) != len(goal):
            return False
        if s == goal:
            # Swapping two equal letters keeps the string unchanged.
            return len(set(s)) < len(s)
        diff = [i for i in range(len(s)) if s[i] != goal[i]]
        if len(diff) != 2:
            return False
        i, j = diff
        return s[i] == goal[j] and s[j] == goal[i]
