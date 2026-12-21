public class Solution
{
    public IList<IList<int>> FindDisappearedNumbers(int[] nums, int lower, int upper)
    {
        var present = new bool[upper + 2];
        foreach (int v in nums) if (v <= upper) present[v] = true;
        var result = new List<IList<int>>();
        int x = lower;
        while (x <= upper)
        {
            if (present[x]) { x++; continue; }
            int begin = x;
            while (x <= upper && !present[x]) x++;
            result.Add(new List<int> { begin, x - 1 });
        }
        return result;
    }
}
