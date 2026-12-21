public class Solution
{
    public int[] GetSneakyNumbers(int[] nums)
    {
        var seen = new bool[nums.Length]; // values are in 0..n-3
        var result = new List<int>();
        foreach (int x in nums)
        {
            if (seen[x]) result.Add(x);
            seen[x] = true;
        }
        return result.ToArray();
    }
}
