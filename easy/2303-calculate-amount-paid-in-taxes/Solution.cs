public class Solution
{
    public double CalculateTax(int[][] brackets, int income)
    {
        long tax = 0; // dollars * percent, kept integral until the end
        int prev = 0;
        foreach (var b in brackets)
        {
            if (income <= prev) break;
            tax += (long)(Math.Min(income, b[0]) - prev) * b[1];
            prev = b[0];
        }
        return tax / 100.0;
    }
}
