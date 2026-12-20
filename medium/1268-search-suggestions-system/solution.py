from bisect import bisect_left
from typing import List


class Solution:
    def suggestedProducts(self, products: List[str], searchWord: str) -> List[List[str]]:
        products = sorted(products)
        result = []
        start = 0
        prefix = ""
        for ch in searchWord:
            prefix += ch
            # The first product >= prefix is where the words with this prefix begin.
            # Prefixes only grow, so the search can start where the last one ended.
            start = bisect_left(products, prefix, start)
            group = []
            for word in products[start:start + 3]:
                if not word.startswith(prefix):
                    break
                group.append(word)
            result.append(group)
        return result
