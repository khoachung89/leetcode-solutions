using System.Text;

public class Solution
{
    public string ConvertToTitle(int columnNumber)
    {
        var sb = new StringBuilder();
        int n = columnNumber;
        while (n > 0)
        {
            n--; // shift to a 0-based digit so 'Z' maps to 25, not 0
            sb.Insert(0, (char)('A' + n % 26));
            n /= 26;
        }
        return sb.ToString();
    }
}
