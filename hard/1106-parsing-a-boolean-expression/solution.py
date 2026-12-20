class Solution:
    def parseBoolExpr(self, expression: str) -> bool:
        stack = []
        for ch in expression:
            if ch == ",":
                continue
            if ch != ")":
                stack.append(ch)  # operator, '(' or a value 't' / 'f'
                continue
            # close a group: collect its values back to '('
            has_true = has_false = False
            while stack[-1] != "(":
                if stack.pop() == "t":
                    has_true = True
                else:
                    has_false = True
            stack.pop()  # the '('
            op = stack.pop()
            if op == "!":
                value = has_false  # the single operand was 'f'
            elif op == "&":
                value = not has_false
            else:  # '|'
                value = has_true
            stack.append("t" if value else "f")
        return stack[-1] == "t"
