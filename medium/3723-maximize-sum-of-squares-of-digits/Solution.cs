using System.Text;

public class Solution
{
    public string MaxSumOfSquares(int num, int sum)
    {
        if ((long)sum > 9L * num) return "";
        int nines = sum / 9, rest = sum % 9;
        var sb = new StringBuilder(num);
        sb.Append('9', nines);
        if (rest > 0) sb.Append((char)('0' + rest));
        sb.Append('0', num - sb.Length);
        return sb.ToString();
    }
}
