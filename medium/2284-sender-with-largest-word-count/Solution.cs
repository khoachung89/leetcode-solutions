public class Solution
{
    public string LargestWordCount(string[] messages, string[] senders)
    {
        var words = new Dictionary<string, int>();
        for (int i = 0; i < messages.Length; i++)
        {
            int spaces = 0;
            foreach (char c in messages[i]) if (c == ' ') spaces++;
            // words are separated by single spaces: count = spaces + 1
            words.TryGetValue(senders[i], out int cur);
            words[senders[i]] = cur + spaces + 1;
        }
        string best = "";
        foreach (var (who, cnt) in words)
        {
            // more words wins; on a tie the lexicographically larger name wins (ordinal, uppercase < lowercase)
            if (best == "" || cnt > words[best] || (cnt == words[best] && string.CompareOrdinal(who, best) > 0))
                best = who;
        }
        return best;
    }
}
