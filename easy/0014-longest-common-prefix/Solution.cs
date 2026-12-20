public class Solution
{
    public string LongestCommonPrefix(string[] strs)
    {
        string first = strs[0];
        // Vertical scan: compare column i of every word with the first word.
        for (int i = 0; i < first.Length; i++)
        {
            for (int k = 1; k < strs.Length; k++)
            {
                if (i == strs[k].Length || strs[k][i] != first[i]) return first.Substring(0, i);
            }
        }
        return first;
    }
}
