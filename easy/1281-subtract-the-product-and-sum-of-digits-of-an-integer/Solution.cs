public class Solution
{
    public int SubtractProductAndSum(int n)
    {
        int product = 1, total = 0;
        while (n > 0)
        {
            int digit = n % 10; // peel off the last digit
            n /= 10;
            product *= digit;
            total += digit;
        }
        return product - total;
    }
}
