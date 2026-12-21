public class Solution
{
    public long NumberOfSubarrays(int[] nums)
    {
        var vals = new List<int>(); // strictly decreasing values
        var cnts = new List<int>(); // how many visible copies of each value
        long total = 0;
        foreach (int x in nums)
        {
            while (vals.Count > 0 && vals[^1] < x)
            {
                vals.RemoveAt(vals.Count - 1);
                cnts.RemoveAt(cnts.Count - 1);
            }
            if (vals.Count > 0 && vals[^1] == x) cnts[^1]++;
            else
            {
                vals.Add(x);
                cnts.Add(1);
            }
            total += cnts[^1];
        }
        return total;
    }
}
