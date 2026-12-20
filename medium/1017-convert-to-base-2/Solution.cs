using System.Text;

public class Solution
{
    public string BaseNeg2(int n)
    {
        if (n == 0) return "0";
        var sb = new StringBuilder();
        long value = n;
        while (value != 0)
        {
            long bit = value & 1; // remainder 0 or 1, the same for base 2 and base -2
            sb.Append(bit);
            value = (value - bit) / -2; // exact division, no rounding needed
        }
        var chars = sb.ToString().ToCharArray();
        Array.Reverse(chars);
        return new string(chars);
    }
}
