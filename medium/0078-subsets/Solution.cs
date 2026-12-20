public class Solution
{
    public IList<IList<int>> Subsets(int[] nums)
    {
        var result = new List<IList<int>> { new List<int>() };
        foreach (int x in nums)
        {
            // every subset so far, once without x (kept) and once with x (added)
            int size = result.Count;
            for (int i = 0; i < size; i++)
            {
                var subset = new List<int>(result[i]) { x };
                result.Add(subset);
            }
        }
        return result;
    }
}
