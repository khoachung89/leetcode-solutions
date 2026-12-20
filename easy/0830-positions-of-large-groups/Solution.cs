public class Solution
{
    public IList<IList<int>> LargeGroupPositions(string s)
    {
        var result = new List<IList<int>>();
        int start = 0;
        for (int i = 1; i <= s.Length; i++)
        {
            // A group ends at the end of the string or where the letter changes.
            if (i == s.Length || s[i] != s[start])
            {
                if (i - start >= 3) result.Add(new List<int> { start, i - 1 });
                start = i;
            }
        }
        return result;
    }
}
