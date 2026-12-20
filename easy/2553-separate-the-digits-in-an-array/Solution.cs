public class Solution
{
    public int[] SeparateDigits(int[] nums)
    {
        var result = new List<int>();
        foreach (int x in nums)
        {
            foreach (char ch in x.ToString()) result.Add(ch - '0');
        }
        return result.ToArray();
    }
}
