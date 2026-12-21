public class Solution
{
    public int NumberOfSubstrings(string s, int k)
    {
        int n = s.Length;
        var cnt = new int[26];
        int ans = 0, left = 0;
        for (int right = 0; right < n; right++)
        {
            int c = s[right] - 'a';
            cnt[c]++;
            // Only the letter just added can have reached k.
            while (cnt[c] >= k)
            {
                ans += n - right; // s[left..right] and every longer end all qualify
                cnt[s[left] - 'a']--;
                left++;
            }
        }
        return ans;
    }
}
