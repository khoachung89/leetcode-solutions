public class Solution
{
    public IList<int> LargestDivisibleSubset(int[] nums)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        var size = new int[n]; // size[i]: longest divisible chain ending at a[i]
        var prev = new int[n]; // previous index in that chain
        int best = 0;
        for (int i = 0; i < n; i++)
        {
            size[i] = 1;
            prev[i] = -1;
            for (int j = 0; j < i; j++)
            {
                if (a[i] % a[j] == 0 && size[j] + 1 > size[i])
                {
                    size[i] = size[j] + 1;
                    prev[i] = j;
                }
            }
            if (size[i] > size[best]) best = i;
        }
        var result = new List<int>();
        for (int i = best; i != -1; i = prev[i]) result.Add(a[i]);
        result.Reverse();
        return result;
    }
}
