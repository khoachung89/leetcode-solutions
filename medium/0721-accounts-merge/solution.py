from typing import List


class Solution:
    def accountsMerge(self, accounts: List[List[str]]) -> List[List[str]]:
        parent = {}  # email -> parent email (union-find)
        owner = {}   # email -> name

        def find(x: str) -> str:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        for account in accounts:
            name, first = account[0], account[1]
            for email in account[1:]:
                if email not in parent:
                    parent[email] = email
                    owner[email] = name
                ra, rb = find(first), find(email)
                if ra != rb:
                    parent[rb] = ra

        groups = {}
        for email in parent:
            groups.setdefault(find(email), []).append(email)
        return [[owner[root]] + sorted(emails) for root, emails in groups.items()]
