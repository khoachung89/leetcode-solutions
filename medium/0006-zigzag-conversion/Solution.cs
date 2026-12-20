using System.Text;

public class Solution
{
    public string Convert(string s, int numRows)
    {
        if (numRows == 1 || numRows >= s.Length) return s;
        var rows = new StringBuilder[numRows];
        for (int i = 0; i < numRows; i++) rows[i] = new StringBuilder();
        int row = 0, step = 1;
        foreach (char ch in s)
        {
            rows[row].Append(ch);
            // Bounce at the top and bottom rows.
            if (row == 0) step = 1;
            else if (row == numRows - 1) step = -1;
            row += step;
        }
        var result = new StringBuilder(s.Length);
        foreach (var r in rows) result.Append(r);
        return result.ToString();
    }
}
