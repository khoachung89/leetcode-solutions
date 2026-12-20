public class Solution
{
    public int LadderLength(string beginWord, string endWord, IList<string> wordList)
    {
        var unseen = new HashSet<string>(wordList);
        if (!unseen.Contains(endWord)) return 0;
        unseen.Remove(beginWord);
        unseen.Remove(endWord);

        // Bidirectional BFS: grow whichever frontier is smaller until they touch.
        var front = new HashSet<string> { beginWord };
        var back = new HashSet<string> { endWord };
        int length = 1; // words on the shortest chain found so far between the two frontiers
        while (front.Count > 0 && back.Count > 0)
        {
            if (front.Count > back.Count) (front, back) = (back, front);
            var nxt = new HashSet<string>();
            foreach (var word in front)
            {
                var chars = word.ToCharArray();
                for (int i = 0; i < chars.Length; i++)
                {
                    char orig = chars[i];
                    for (char c = 'a'; c <= 'z'; c++)
                    {
                        chars[i] = c;
                        var cand = new string(chars);
                        if (back.Contains(cand)) return length + 1;
                        if (unseen.Remove(cand)) nxt.Add(cand);
                    }
                    chars[i] = orig;
                }
            }
            front = nxt;
            length++;
        }
        return 0;
    }
}
