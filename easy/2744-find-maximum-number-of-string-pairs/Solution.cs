public class Solution
{
    public int MaximumNumberOfStringPairs(string[] words)
    {
        var seen = new HashSet<string>();
        int pairs = 0;
        foreach (var w in words)
        {
            var arr = w.ToCharArray();
            Array.Reverse(arr);
            if (seen.Contains(new string(arr))) pairs++;
            seen.Add(w);
        }
        return pairs;
    }
}
