public class Solution
{
    public string FindLatestTime(string s)
    {
        // try every valid time from the latest down; the first one that fits the pattern wins
        for (int h = 11; h >= 0; h--)
        {
            for (int m = 59; m >= 0; m--)
            {
                string t = $"{h:D2}:{m:D2}";
                bool ok = true;
                for (int i = 0; i < 5 && ok; i++)
                    if (s[i] != '?' && s[i] != t[i]) ok = false;
                if (ok) return t;
            }
        }
        return "";
    }
}
