public class Solution
{
    public int NumSplits(string s)
    {
        var right = new int[26];
        foreach (char c in s) right[c - 'a']++;
        int rightDistinct = right.Count(k => k > 0);
        var left = new bool[26];
        int leftDistinct = 0, ways = 0;
        for (int i = 0; i < s.Length - 1; i++)
        {
            // the split point moves past s[i]
            int k = s[i] - 'a';
            if (!left[k]) { left[k] = true; leftDistinct++; }
            if (--right[k] == 0) rightDistinct--;
            if (leftDistinct == rightDistinct) ways++;
        }
        return ways;
    }
}
