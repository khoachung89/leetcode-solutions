class Solution:
    def evaluate(self, expression: str) -> int:
        s = expression
        scopes = []  # stack of dicts, innermost scope last
        pos = 0

        def read_token() -> str:
            nonlocal pos
            start = pos
            while s[pos] not in " )":
                pos += 1
            return s[start:pos]

        def lookup(name: str) -> int:
            for scope in reversed(scopes):
                if name in scope:
                    return scope[name]
            raise KeyError(name)

        def parse() -> int:
            nonlocal pos
            if s[pos] != "(":
                token = read_token()
                if token[0] == "-" or token[0].isdigit():
                    return int(token)
                return lookup(token)
            pos += 1  # skip "("
            op = read_token()
            pos += 1  # skip the space after the keyword
            if op == "add" or op == "mult":
                a = parse()
                pos += 1  # space
                b = parse()
                pos += 1  # ")"
                return a + b if op == "add" else a * b
            scopes.append({})  # let
            while True:
                if s[pos].islower():
                    start = pos
                    name = read_token()
                    if s[pos] == ")":  # a lone variable is the final expression
                        pos = start
                        break
                    pos += 1  # space
                    scopes[-1][name] = parse()
                    pos += 1  # space
                else:
                    break
            value = parse()
            pos += 1  # ")"
            scopes.pop()
            return value

        return parse()
