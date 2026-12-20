using System.Text;

public class Solution
{
    public string ConvertToBase7(int num)
    {
        if (num == 0) return "0";
        long n = Math.Abs((long)num);
        var sb = new StringBuilder();
        while (n > 0)
        {
            sb.Insert(0, (char)('0' + n % 7)); // prepend: digits come out least significant first
            n /= 7;
        }
        if (num < 0) sb.Insert(0, '-');
        return sb.ToString();
    }
}
