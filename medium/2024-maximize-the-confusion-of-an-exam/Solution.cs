public class Solution
{
    public int MaxConsecutiveAnswers(string answerKey, int k)
    {
        int t = 0, f = 0; // counts of 'T' and 'F' inside the window
        int left = 0, best = 0;
        for (int right = 0; right < answerKey.Length; right++)
        {
            if (answerKey[right] == 'T') t++;
            else f++;
            // the window is fixable if the rarer letter needs at most k flips
            while (Math.Min(t, f) > k)
            {
                if (answerKey[left] == 'T') t--;
                else f--;
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
