public class Solution
{
    public int DifferenceOfSums(int n, int m)
    {
        int total = n * (n + 1) / 2;          // 1 + 2 + ... + n
        int k = n / m;                         // multiples of m: m, 2m, ..., km
        int divisible = m * k * (k + 1) / 2;
        return total - 2 * divisible;          // (total - divisible) - divisible
    }
}
