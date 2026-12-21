public class Solution
{
    public int GcdOfOddEvenSums(int n)
    {
        long a = (long)n * n; // 1 + 3 + ... + (2n - 1)
        long b = (long)n * (n + 1); // 2 + 4 + ... + 2n
        while (b != 0) (a, b) = (b, a % b);
        return (int)a; // always equals n
    }
}
