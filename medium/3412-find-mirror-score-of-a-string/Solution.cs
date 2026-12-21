public class Solution
{
    public long CalculateScore(string s)
    {
        var stacks = new Stack<int>[26]; // unmarked indexes of each letter, newest on top
        for (int c = 0; c < 26; c++) stacks[c] = new Stack<int>();
        long score = 0;
        for (int i = 0; i < s.Length; i++)
        {
            int c = s[i] - 'a';
            var mirror = stacks[25 - c];
            if (mirror.Count > 0) score += i - mirror.Pop(); // the closest unmarked mirror letter
            else stacks[c].Push(i);
        }
        return score;
    }
}
