public class Solution
{
    public string AnswerString(string word, int numFriends)
    {
        if (numFriends == 1) return word;
        int longest = word.Length - numFriends + 1; // the other friends need at least one letter each
        string best = "";
        for (int i = 0; i < word.Length; i++)
        {
            string cand = word.Substring(i, Math.Min(longest, word.Length - i));
            if (string.CompareOrdinal(cand, best) > 0) best = cand;
        }
        return best;
    }
}
