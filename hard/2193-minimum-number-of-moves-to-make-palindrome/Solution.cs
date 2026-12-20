public class Solution
{
    public int MinMovesToMakePalindrome(string s)
    {
        char[] chars = s.ToCharArray();
        int left = 0, right = chars.Length - 1, moves = 0;
        while (left < right)
        {
            // Find the partner of chars[left], scanning in from the right end.
            int k = right;
            while (chars[k] != chars[left]) k--;
            if (k == left)
            {
                // chars[left] has no partner: it is the middle letter. Nudge it one
                // step right and retry; it drifts toward the centre over time.
                (chars[left], chars[left + 1]) = (chars[left + 1], chars[left]);
                moves++;
                continue;
            }
            // Bubble the partner out to position `right`.
            for (int j = k; j < right; j++) (chars[j], chars[j + 1]) = (chars[j + 1], chars[j]);
            moves += right - k;
            left++;
            right--;
        }
        return moves;
    }
}
