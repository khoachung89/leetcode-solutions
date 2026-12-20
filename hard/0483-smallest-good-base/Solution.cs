public class Solution
{
    public string SmallestGoodBase(string n)
    {
        ulong num = ulong.Parse(n);
        int bits = 64 - System.Numerics.BitOperations.LeadingZeroCount(num);
        // m = number of digits minus one; more digits means a smaller base
        for (int m = bits - 1; m >= 2; m--)
        {
            ulong lo = 2, hi = (ulong)Math.Pow(num, 1.0 / m) + 1;
            while (lo <= hi)
            {
                ulong k = lo + (hi - lo) / 2;
                int cmp = Compare(k, m, num);
                if (cmp == 0) return k.ToString();
                if (cmp < 0) lo = k + 1;
                else hi = k - 1;
            }
        }
        return (num - 1).ToString(); // "11" in base n - 1 always works
    }

    // Sign of (1 + k + ... + k^m) - num, stopping early once the sum passes num.
    private static int Compare(ulong k, int m, ulong num)
    {
        ulong total = 1, power = 1;
        for (int i = 0; i < m; i++)
        {
            ulong room = num - total; // total <= num here, so no underflow
            if (power > room / k) return 1; // power * k > room: the sum passes num (checked without overflow)
            power *= k;
            total += power;
        }
        return total == num ? 0 : -1;
    }
}
