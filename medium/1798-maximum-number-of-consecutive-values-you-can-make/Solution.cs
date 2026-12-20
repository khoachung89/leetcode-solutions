public class Solution
{
    public int GetMaximumConsecutive(int[] coins)
    {
        var sorted = (int[])coins.Clone();
        Array.Sort(sorted);
        int reach = 1; // every value in [0, reach) can be made
        foreach (int c in sorted)
        {
            if (c > reach) break; // nothing can make the value `reach`
            reach += c;
        }
        return reach;
    }
}
