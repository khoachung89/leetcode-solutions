using System.Text;

public class Solution
{
    private const string Digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    private static string ToBase(long x, int b)
    {
        if (x == 0) return "0";
        var sb = new StringBuilder();
        while (x > 0)
        {
            sb.Insert(0, Digits[(int)(x % b)]);
            x /= b;
        }
        return sb.ToString();
    }

    public string ConcatHex36(int n)
    {
        long sq = (long)n * n;
        return ToBase(sq, 16) + ToBase(sq * n, 36);
    }
}
