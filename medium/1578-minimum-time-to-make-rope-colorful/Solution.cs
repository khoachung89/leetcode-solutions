public class Solution
{
    public int MinCost(string colors, int[] neededTime)
    {
        int total = 0;
        int keep = 0; // largest time in the current run of equal colours (the balloon we keep)
        for (int i = 0; i < neededTime.Length; i++)
        {
            if (i > 0 && colors[i] != colors[i - 1]) keep = 0;
            int t = neededTime[i];
            total += Math.Min(keep, t); // remove the cheaper of the kept one and the new one
            keep = Math.Max(keep, t);
        }
        return total;
    }
}
