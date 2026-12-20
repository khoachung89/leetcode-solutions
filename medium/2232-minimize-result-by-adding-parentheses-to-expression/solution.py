class Solution:
    def minimizeResult(self, expression: str) -> str:
        plus = expression.index("+")
        n = len(expression)
        best_value = None
        best = ""
        # "(" goes before index i of the left number, ")" goes after index j - 1 of the right one.
        for i in range(plus):
            outer_left = int(expression[:i]) if i > 0 else 1
            inner_left = int(expression[i:plus])
            for j in range(plus + 2, n + 1):
                inner_right = int(expression[plus + 1:j])
                outer_right = int(expression[j:]) if j < n else 1
                value = outer_left * (inner_left + inner_right) * outer_right
                if best_value is None or value < best_value:
                    best_value = value
                    best = expression[:i] + "(" + expression[i:j] + ")" + expression[j:]
        return best
