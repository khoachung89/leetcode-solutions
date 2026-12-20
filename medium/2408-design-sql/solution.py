from typing import List


class SQL:
    def __init__(self, names: List[str], columns: List[int]):
        # name -> [column count, next row id, {row id: row}]
        self.tables = {name: [cols, 1, {}] for name, cols in zip(names, columns)}

    def ins(self, name: str, row: List[str]) -> bool:
        table = self.tables.get(name)
        if table is None or len(row) != table[0]:
            return False
        table[2][table[1]] = list(row)
        table[1] += 1
        return True

    def rmv(self, name: str, rowId: int) -> None:
        table = self.tables.get(name)
        if table is not None:
            table[2].pop(rowId, None)

    def sel(self, name: str, rowId: int, columnId: int) -> str:
        table = self.tables.get(name)
        if table is None or rowId not in table[2] or not 1 <= columnId <= table[0]:
            return "<null>"
        return table[2][rowId][columnId - 1]

    def exp(self, name: str) -> List[str]:
        table = self.tables.get(name)
        if table is None:
            return []
        # dicts keep insertion order, which is increasing row id
        return [",".join([str(rid)] + row) for rid, row in table[2].items()]
