public class Solution
{
    public int TotalMoney(int n)
    {
        int weeks = n / 7, days = n % 7;
        // Week k (0-based) pays 28 + 7k in total; the partial week starts at weeks + 1.
        int full = 28 * weeks + 7 * weeks * (weeks - 1) / 2;
        int partial = days * (weeks + 1) + days * (days - 1) / 2;
        return full + partial;
    }
}
