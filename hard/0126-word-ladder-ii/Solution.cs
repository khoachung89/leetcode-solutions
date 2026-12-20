public class Solution
{
    private Dictionary<string, List<string>> parents;
    private string begin;
    private List<IList<string>> result;
    private List<string> path;

    public IList<IList<string>> FindLadders(string beginWord, string endWord, IList<string> wordList)
    {
        var unseen = new HashSet<string>(wordList);
        result = new List<IList<string>>();
        if (!unseen.Contains(endWord)) return result;
        unseen.Remove(beginWord);

        // BFS by levels; parents[w] = words on the previous level that reach w in one step.
        parents = new Dictionary<string, List<string>>();
        var level = new List<string> { beginWord };
        bool found = false;
        while (level.Count > 0 && !found)
        {
            var nxt = new Dictionary<string, List<string>>();
            foreach (var word in level)
            {
                var chars = word.ToCharArray();
                for (int i = 0; i < chars.Length; i++)
                {
                    char orig = chars[i];
                    for (char c = 'a'; c <= 'z'; c++)
                    {
                        chars[i] = c;
                        var cand = new string(chars);
                        if (!unseen.Contains(cand)) continue;
                        if (!nxt.TryGetValue(cand, out var ps)) nxt[cand] = ps = new List<string>();
                        ps.Add(word);
                        if (cand == endWord) found = true;
                    }
                    chars[i] = orig;
                }
            }
            foreach (var kv in nxt)
            {
                unseen.Remove(kv.Key); // a word is only used on its shortest level
                parents[kv.Key] = kv.Value;
            }
            level = nxt.Keys.ToList();
        }
        if (!found) return result;

        // Walk the parent links back from endWord; every route is a shortest ladder.
        begin = beginWord;
        path = new List<string> { endWord };
        Back(endWord);
        return result;
    }

    private void Back(string word)
    {
        if (word == begin)
        {
            var copy = new List<string>(path);
            copy.Reverse();
            result.Add(copy);
            return;
        }
        foreach (var p in parents[word])
        {
            path.Add(p);
            Back(p);
            path.RemoveAt(path.Count - 1);
        }
    }
}
