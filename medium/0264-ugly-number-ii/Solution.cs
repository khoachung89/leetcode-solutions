public class Solution
{
    public int NthUglyNumber(int n)
    {
        // long: a candidate can pass int.MaxValue even though the answer fits in an int
        var ugly = new long[n];
        ugly[0] = 1;
        int i2 = 0, i3 = 0, i5 = 0; // next element to multiply by 2, 3, 5
        for (int k = 1; k < n; k++)
        {
            long c2 = ugly[i2] * 2, c3 = ugly[i3] * 3, c5 = ugly[i5] * 5;
            long next = Math.Min(c2, Math.Min(c3, c5));
            ugly[k] = next;
            // advance every pointer that produced next, so duplicates are skipped
            if (next == c2) i2++;
            if (next == c3) i3++;
            if (next == c5) i5++;
        }
        return (int)ugly[n - 1];
    }
}
