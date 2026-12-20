public class Solution
{
    public IList<int> TargetIndices(int[] nums, int target)
    {
        // After sorting, the copies of target sit right after every smaller value.
        int less = 0, equal = 0;
        foreach (int x in nums)
        {
            if (x < target) less++;
            else if (x == target) equal++;
        }
        var result = new List<int>();
        for (int i = less; i < less + equal; i++) result.Add(i);
        return result;
    }
}
