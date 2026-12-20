from typing import List


class Solution:
    def getFolderNames(self, names: List[str]) -> List[str]:
        next_k = {}  # name in use -> next suffix number to try
        result = []
        for name in names:
            if name not in next_k:
                next_k[name] = 1
                result.append(name)
                continue
            k = next_k[name]
            while f"{name}({k})" in next_k:
                k += 1
            new_name = f"{name}({k})"
            next_k[name] = k + 1
            next_k[new_name] = 1
            result.append(new_name)
        return result
