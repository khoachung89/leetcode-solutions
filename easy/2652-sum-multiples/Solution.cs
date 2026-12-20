public class Solution
{
    public int SumOfMultiples(int n)
    {
        // k + 2k + ... + mk with m = n / k
        int Multiples(int k)
        {
            int m = n / k;
            return k * m * (m + 1) / 2;
        }
        // Inclusion-exclusion over the divisors 3, 5 and 7.
        return Multiples(3) + Multiples(5) + Multiples(7)
             - Multiples(15) - Multiples(21) - Multiples(35)
             + Multiples(105);
    }
}
