public class Solution
{
    public int Clumsy(int n)
    {
        // Groups of four numbers k, k-1, k-2, k-3 read as (k * (k-1) / (k-2)) + (k-3);
        // the first group's product-quotient is added, every later one subtracted.
        int Head(int k)
        {
            int v = k;
            if (k >= 2) v *= k - 1; // at most 10^4 * 10^4, fits in int
            if (k >= 3) v /= k - 2;
            return v;
        }

        int result = Head(n) + (n >= 4 ? n - 3 : 0);
        for (int k = n - 4; k >= 1; k -= 4)
        {
            result -= Head(k);
            if (k >= 4) result += k - 3;
        }
        return result;
    }
}
