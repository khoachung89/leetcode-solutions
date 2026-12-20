public class Solution
{
    public int BalancedString(string s)
    {
        int n = s.Length, quota = n / 4;
        var count = new int[128];
        foreach (char c in s) count[c]++;
        bool Fits() => count['Q'] <= quota && count['W'] <= quota && count['E'] <= quota && count['R'] <= quota;
        if (Fits()) return 0; // all counts <= n/4 and summing to n means all equal
        int best = n, left = 0;
        for (int right = 0; right < n; right++)
        {
            count[s[right]]--; // s[right] joins the window (leaves the outside)
            // the window works when nothing outside it exceeds the quota
            while (left < n && Fits())
            {
                best = Math.Min(best, right - left + 1);
                count[s[left]]++;
                left++;
            }
        }
        return best;
    }
}
