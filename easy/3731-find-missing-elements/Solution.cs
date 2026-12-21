public class Solution
{
    public IList<int> FindMissingElements(int[] nums)
    {
        var present = new HashSet<int>(nums);
        int lo = nums.Min(), hi = nums.Max();
        var res = new List<int>();
        for (int x = lo; x <= hi; x++) if (!present.Contains(x)) res.Add(x);
        return res;
    }
}
