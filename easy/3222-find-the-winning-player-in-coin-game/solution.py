class Solution:
    def losingPlayer(self, x: int, y: int) -> str:
        # every move uses one 75 coin and four 10 coins
        turns = min(x, y // 4)
        return "Alice" if turns % 2 == 1 else "Bob"
