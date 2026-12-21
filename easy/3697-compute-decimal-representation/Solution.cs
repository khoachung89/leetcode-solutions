public class Solution
{
    public int[] DecimalRepresentation(int n)
    {
        var parts = new List<int>();
        long place = 1;
        while (n > 0)
        {
            int digit = n % 10;
            if (digit != 0) parts.Add((int)(digit * place));
            n /= 10;
            place *= 10;
        }
        parts.Reverse();
        return parts.ToArray();
    }
}
