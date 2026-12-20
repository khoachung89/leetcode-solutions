class Solution:
    def canReach(self, s: str, minJump: int, maxJump: int) -> bool:
        n = len(s)
        reach = [False] * n
        reach[0] = True
        window = 0  # reachable indexes in [i - maxJump, i - minJump]
        for i in range(1, n):
            if i - minJump >= 0 and reach[i - minJump]:
                window += 1  # index i - minJump enters the window
            if i - maxJump - 1 >= 0 and reach[i - maxJump - 1]:
                window -= 1  # index i - maxJump - 1 leaves it
            reach[i] = s[i] == "0" and window > 0
        return reach[n - 1]
