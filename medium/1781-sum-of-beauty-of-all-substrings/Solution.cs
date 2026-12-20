public class Solution
{
    public int BeautySum(string s)
    {
        int n = s.Length;
        int total = 0;
        for (int i = 0; i < n; i++)
        {
            var cnt = new int[26];
            for (int j = i; j < n; j++)
            {
                cnt[s[j] - 'a']++;
                int hi = 0, lo = n + 1;
                foreach (int c in cnt)
                {
                    if (c > 0)
                    {
                        if (c > hi) hi = c;
                        if (c < lo) lo = c;
                    }
                }
                total += hi - lo; // beauty of s[i..j]
            }
        }
        return total;
    }
}
