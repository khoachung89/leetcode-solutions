public class Solution
{
    public int BeautifulSubstrings(string s, int k)
    {
        int n = s.Length, count = 0;
        for (int i = 0; i < n; i++)
        {
            int v = 0, c = 0;
            for (int j = i; j < n; j++)
            {
                if ("aeiou".IndexOf(s[j]) >= 0) v++;
                else c++;
                if (v == c && (v * c) % k == 0) count++;
            }
        }
        return count;
    }
}
