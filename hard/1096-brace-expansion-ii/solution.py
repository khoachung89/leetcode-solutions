from typing import List, Set


class Solution:
    def braceExpansionII(self, expression: str) -> List[str]:
        s = expression
        pos = 0

        def parse_union() -> Set[str]:
            # union := concat (',' concat)*
            nonlocal pos
            result = set()
            while True:
                result |= parse_concat()
                if pos < len(s) and s[pos] == ",":
                    pos += 1
                else:
                    return result

        def parse_concat() -> Set[str]:
            # concat := (letter | '{' union '}')+, a product of the parts
            nonlocal pos
            result = {""}
            while pos < len(s) and s[pos] not in ",}":
                if s[pos] == "{":
                    pos += 1
                    part = parse_union()
                    pos += 1  # skip the matching '}'
                else:
                    part = {s[pos]}
                    pos += 1
                result = {a + b for a in result for b in part}
            return result

        return sorted(parse_union())
