public class Solution
{
    public int CountKConstraintSubstrings(string s, int k)
    {
        var cnt = new int[2]; // zeros and ones in the window s[left..right]
        int left = 0, total = 0;
        for (int right = 0; right < s.Length; right++)
        {
            cnt[s[right] - '0']++;
            while (cnt[0] > k && cnt[1] > k)
            {
                cnt[s[left] - '0']--;
                left++;
            }
            total += right - left + 1; // every start in left..right is valid
        }
        return total;
    }
}
