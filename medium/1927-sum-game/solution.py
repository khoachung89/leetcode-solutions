class Solution:
    def sumGame(self, num: str) -> bool:
        half = len(num) // 2
        diff = 0  # left digit sum minus right digit sum
        q_left = q_right = 0
        for i, ch in enumerate(num):
            if ch == "?":
                if i < half:
                    q_left += 1
                else:
                    q_right += 1
            elif i < half:
                diff += int(ch)
            else:
                diff -= int(ch)
        # An odd number of '?' gives Alice the last move, and she can always spoil equality.
        if (q_left + q_right) % 2 == 1:
            return True
        # Bob mirrors Alice (she writes d, he answers 9 - d on the other side), so each pair
        # of '?' that straddles the halves adds 9 to one side; Bob wins only on exact balance.
        return 2 * diff != 9 * (q_right - q_left)
