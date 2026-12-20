public class Solution
{
    public string AbbreviateProduct(int left, int right)
    {
        // 1. Trailing zeros = min(#factors of 2, #factors of 5) in the product.
        int twos = 0, fives = 0;
        for (int i = left; i <= right; i++)
        {
            int x = i;
            while (x % 2 == 0) { x /= 2; twos++; }
            while (x % 5 == 0) { x /= 5; fives++; }
        }
        int zeros = Math.Min(twos, fives);

        // 2. Second pass: remove `zeros` twos and fives; track exact (< 1e10), last 5 digits, leading digits.
        const long Limit = 10_000_000_000L;
        int rem2 = zeros, rem5 = zeros;
        long exact = 1, suffix = 1;
        bool big = false;
        double lead = 1.0;
        for (int i = left; i <= right; i++)
        {
            long x = i;
            while (rem2 > 0 && x % 2 == 0) { x /= 2; rem2--; }
            while (rem5 > 0 && x % 5 == 0) { x /= 5; rem5--; }
            suffix = suffix * x % 100000;
            if (!big)
            {
                exact *= x;
                if (exact >= Limit) big = true;
            }
            lead *= i;
            while (lead >= 1e10) lead /= 10;
        }

        if (!big) return $"{exact}e{zeros}";
        while (lead >= 1e5) lead /= 10;
        return $"{(long)Math.Floor(lead)}...{suffix:D5}e{zeros}";
    }
}
