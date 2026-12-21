public class Spreadsheet
{
    private readonly Dictionary<string, int> cells = new(); // only cells that were set; others read as 0

    public Spreadsheet(int rows) { }

    public void SetCell(string cell, int value) => cells[cell] = value;

    public void ResetCell(string cell) => cells.Remove(cell);

    private int Operand(string token) =>
        char.IsLetter(token[0]) ? cells.GetValueOrDefault(token) : int.Parse(token);

    public int GetValue(string formula)
    {
        var parts = formula.Substring(1).Split('+');
        return Operand(parts[0]) + Operand(parts[1]);
    }
}
