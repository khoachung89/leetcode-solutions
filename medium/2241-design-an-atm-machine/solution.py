from typing import List


class ATM:
    NOTES = [20, 50, 100, 200, 500]

    def __init__(self):
        self.count = [0] * 5

    def deposit(self, banknotesCount: List[int]) -> None:
        for i in range(5):
            self.count[i] += banknotesCount[i]

    def withdraw(self, amount: int) -> List[int]:
        take = [0] * 5
        # the machine always prefers larger notes; plan first, commit only if the plan is exact
        for i in range(4, -1, -1):
            take[i] = min(self.count[i], amount // self.NOTES[i])
            amount -= take[i] * self.NOTES[i]
        if amount != 0:
            return [-1]
        for i in range(5):
            self.count[i] -= take[i]
        return take
