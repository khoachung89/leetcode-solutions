public class Solution
{
    public int NumMatchingSubseq(string s, string[] words)
    {
        // waiting[c] holds (word index, position) for words whose next needed letter is c
        var waiting = new List<(int Word, int Pos)>[26];
        for (int c = 0; c < 26; c++) waiting[c] = new List<(int, int)>();
        for (int i = 0; i < words.Length; i++) waiting[words[i][0] - 'a'].Add((i, 0));
        int count = 0;
        foreach (char ch in s)
        {
            var bucket = waiting[ch - 'a'];
            waiting[ch - 'a'] = new List<(int, int)>();
            foreach (var (i, p) in bucket)
            {
                int pos = p + 1;
                if (pos == words[i].Length) count++;
                else waiting[words[i][pos] - 'a'].Add((i, pos));
            }
        }
        return count;
    }
}
