class Solution:
    def canAliceWin(self, n: int) -> bool:
        take = 10
        alice_turn = True
        while take > 0 and n >= take:
            n -= take
            take -= 1
            alice_turn = not alice_turn
        # the player whose turn it is now cannot move and loses
        return not alice_turn
