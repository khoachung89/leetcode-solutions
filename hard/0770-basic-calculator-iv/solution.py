from typing import Dict, List, Tuple

Poly = Dict[Tuple[str, ...], int]  # sorted variable names of a term -> coefficient


def _add(p: Poly, q: Poly, sign: int) -> Poly:
    res = dict(p)
    for term, coef in q.items():
        res[term] = res.get(term, 0) + sign * coef
    return res


def _mul(p: Poly, q: Poly) -> Poly:
    res: Poly = {}
    for t1, c1 in p.items():
        for t2, c2 in q.items():
            term = tuple(sorted(t1 + t2))
            res[term] = res.get(term, 0) + c1 * c2
    return res


class Solution:
    def basicCalculatorIV(self, expression: str, evalvars: List[str], evalints: List[int]) -> List[str]:
        known = dict(zip(evalvars, evalints))
        tokens = []
        i = 0
        while i < len(expression):  # split into names, numbers, operators, parentheses
            ch = expression[i]
            if ch.isalnum():
                j = i
                while j < len(expression) and expression[j].isalnum():
                    j += 1
                tokens.append(expression[i:j])
                i = j
            else:
                if ch != " ":
                    tokens.append(ch)
                i += 1
        pos = 0

        def factor() -> Poly:
            nonlocal pos
            tok = tokens[pos]
            pos += 1
            if tok == "(":
                p = expr()
                pos += 1  # skip ")"
                return p
            if tok.isdigit():
                return {(): int(tok)}
            if tok in known:  # a variable with a given value is just a number
                return {(): known[tok]}
            return {(tok,): 1}

        def term() -> Poly:  # factors joined by "*"
            nonlocal pos
            p = factor()
            while pos < len(tokens) and tokens[pos] == "*":
                pos += 1
                p = _mul(p, factor())
            return p

        def expr() -> Poly:  # terms joined by "+" or "-"
            nonlocal pos
            p = term()
            while pos < len(tokens) and tokens[pos] in "+-":
                sign = 1 if tokens[pos] == "+" else -1
                pos += 1
                p = _add(p, term(), sign)
            return p

        poly = expr()
        # Higher degree first; equal degree in lexicographic order of the variable lists.
        terms = sorted((t for t, c in poly.items() if c != 0), key=lambda t: (-len(t), t))
        return [str(poly[t]) + "".join("*" + v for v in t) for t in terms]
