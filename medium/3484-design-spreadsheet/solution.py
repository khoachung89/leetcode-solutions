class Spreadsheet:
    def __init__(self, rows: int):
        self.cells = {}  # only cells that were set; others read as 0

    def setCell(self, cell: str, value: int) -> None:
        self.cells[cell] = value

    def resetCell(self, cell: str) -> None:
        self.cells.pop(cell, None)

    def _operand(self, token: str) -> int:
        if token[0].isalpha():
            return self.cells.get(token, 0)
        return int(token)

    def getValue(self, formula: str) -> int:
        left, right = formula[1:].split("+")
        return self._operand(left) + self._operand(right)
