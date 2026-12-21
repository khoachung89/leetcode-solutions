public class Solution
{
    public bool[] TransformStr(string s, string[] strs)
    {
        int n = s.Length;
        var prefix = new int[n + 1]; // ones in s[0..i)
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + (s[i] == '1' ? 1 : 0);
        int ones = prefix[n];

        bool Check(string t)
        {
            // Same number of 1s, and no prefix of t may hold more 1s than the same prefix of s.
            int fix = 0, free = 0;
            foreach (char c in t)
            {
                if (c == '1') fix++;
                else if (c == '?') free++;
            }
            int need = ones - fix;
            if (need < 0 || need > free) return false;
            // The needed 1s go on the last question marks, keeping every prefix count lowest.
            int skip = free - need, have = 0;
            for (int i = 0; i < n; i++)
            {
                char c = t[i];
                if (c == '?')
                {
                    if (skip > 0) skip--;
                    else have++;
                }
                else if (c == '1') have++;
                if (have > prefix[i + 1]) return false;
            }
            return true;
        }

        var answer = new bool[strs.Length];
        for (int i = 0; i < strs.Length; i++) answer[i] = Check(strs[i]);
        return answer;
    }
}
