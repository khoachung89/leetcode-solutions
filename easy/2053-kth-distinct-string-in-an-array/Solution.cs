public class Solution
{
    public string KthDistinct(string[] arr, int k)
    {
        var count = new Dictionary<string, int>();
        foreach (var s in arr)
            count[s] = count.GetValueOrDefault(s) + 1;
        foreach (var s in arr)
        {
            if (count[s] == 1)
            {
                k--;
                if (k == 0) return s;
            }
        }
        return "";
    }
}
