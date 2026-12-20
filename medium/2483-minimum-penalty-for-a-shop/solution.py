class Solution:
    def bestClosingTime(self, customers: str) -> int:
        # Moving the closing hour past hour i changes the penalty by -1 for 'Y'
        # (a customer is now served) and +1 for 'N' (an idle open hour).
        # Track gain = penalty(0) - penalty(j); the best j maximises it.
        gain = best = 0
        best_hour = 0
        for i, c in enumerate(customers):
            gain += 1 if c == "Y" else -1
            if gain > best:  # strict: keep the earliest hour on ties
                best = gain
                best_hour = i + 1
        return best_hour
