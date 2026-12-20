from typing import List


class Solution:
    def deleteDuplicateFolder(self, paths: List[List[str]]) -> List[List[str]]:
        # trie of folders, node 0 is the root; a child is always created after its parent,
        # so every child has a larger index than its parent
        children = [{}]
        parent = [-1]
        name_of = [""]
        for path in paths:
            cur = 0
            for name in path:
                nxt = children[cur].get(name)
                if nxt is None:
                    nxt = len(children)
                    children.append({})
                    parent.append(cur)
                    name_of.append(name)
                    children[cur][name] = nxt
                cur = nxt
        n = len(children)

        # bottom-up (decreasing index): id of a subtree shape = sorted (name, child id) pairs
        shape_id = {}
        shape_count = []
        node_shape = [0] * n
        for v in range(n - 1, -1, -1):
            key = tuple(sorted((name, node_shape[c]) for name, c in children[v].items()))
            sid = shape_id.get(key)
            if sid is None:
                sid = len(shape_count)
                shape_id[key] = sid
                shape_count.append(0)
            shape_count[sid] += 1
            node_shape[v] = sid
        empty = shape_id[()]  # leaves never count as duplicates

        # top-down (increasing index): a folder survives if it is unique and its parent survives
        result = []
        full_path = [None] * n
        full_path[0] = []
        for v in range(1, n):
            p = parent[v]
            if full_path[p] is None:
                continue  # an ancestor was deleted
            sid = node_shape[v]
            if sid != empty and shape_count[sid] > 1:
                continue  # deleted together with its subtree
            full_path[v] = full_path[p] + [name_of[v]]
            result.append(full_path[v])
        return result
