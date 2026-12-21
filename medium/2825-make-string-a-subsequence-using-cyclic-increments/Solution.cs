public class Solution
{
    public bool CanMakeSubsequence(string str1, string str2)
    {
        int j = 0, m = str2.Length;
        for (int i = 0; i < str1.Length && j < m; i++)
        {
            int c = str1[i] - 'a';
            int want = str2[j] - 'a';
            // Match as is, or after one cyclic increment ('z' becomes 'a').
            if (c == want || (c + 1) % 26 == want) j++;
        }
        return j == m;
    }
}
