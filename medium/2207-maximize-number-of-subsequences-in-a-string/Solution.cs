public class Solution
{
    public long MaximumSubsequenceCount(string text, string pattern)
    {
        char first = pattern[0], second = pattern[1];
        long pairs = 0, countFirst = 0, countSecond = 0;
        foreach (char ch in text)
        {
            if (ch == second)
            {
                pairs += countFirst; // every earlier first-char pairs with this one
                countSecond++;
            }
            if (ch == first) countFirst++;
        }
        // Insert first at the very front or second at the very end.
        return pairs + Math.Max(countFirst, countSecond);
    }
}
