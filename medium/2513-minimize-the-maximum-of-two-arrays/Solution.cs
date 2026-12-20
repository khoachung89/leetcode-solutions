public class Solution
{
    public int MinimizeSet(int divisor1, int divisor2, int uniqueCnt1, int uniqueCnt2)
    {
        long d1 = divisor1, d2 = divisor2, u1 = uniqueCnt1, u2 = uniqueCnt2;
        long a = d1, b = d2;
        while (b != 0) { long t = a % b; a = b; b = t; }
        long lcm = d1 / a * d2; // up to 10^10, needs 64 bits

        // numbers in 1..x usable by arr1, by arr2, and by at least one of them
        bool Enough(long x) => x - x / d1 >= u1 && x - x / d2 >= u2 && x - x / lcm >= u1 + u2;

        long lo = 1, hi = 2 * (u1 + u2); // hi is always enough
        while (lo < hi)
        {
            long mid = lo + (hi - lo) / 2;
            if (Enough(mid)) hi = mid;
            else lo = mid + 1;
        }
        return (int)lo;
    }
}
