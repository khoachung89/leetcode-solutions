using System.Text;

public class Solution
{
    public string MergeCharacters(string s, int k)
    {
        var chars = new List<char>(s);
        bool merged = true;
        while (merged)
        {
            merged = false;
            int n = chars.Count;
            for (int i = 0; i < n && !merged; i++)
            {
                for (int j = i + 1; j < Math.Min(n, i + k + 1); j++)
                {
                    if (chars[j] == chars[i])
                    {
                        chars.RemoveAt(j); // the right one merges into the left one
                        merged = true;
                        break;
                    }
                }
            }
        }
        return new string(chars.ToArray());
    }
}
