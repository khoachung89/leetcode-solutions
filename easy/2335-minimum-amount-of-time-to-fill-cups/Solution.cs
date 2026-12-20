public class Solution
{
    public int FillCups(int[] amount)
    {
        // Each second fills at most 2 cups, and never 2 of the same type.
        int total = amount[0] + amount[1] + amount[2];
        return Math.Max(amount.Max(), (total + 1) / 2);
    }
}
