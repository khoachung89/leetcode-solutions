using System.Text;

public class Solution
{
    public string ClearStars(string s)
    {
        var stacks = new Stack<int>[26]; // positions of each letter still kept
        for (int c = 0; c < 26; c++) stacks[c] = new Stack<int>();
        var removed = new bool[s.Length];
        for (int i = 0; i < s.Length; i++)
        {
            if (s[i] == '*')
            {
                removed[i] = true;
                for (int c = 0; c < 26; c++)
                {
                    // smallest letter present, its latest copy
                    if (stacks[c].Count > 0)
                    {
                        removed[stacks[c].Pop()] = true;
                        break;
                    }
                }
            }
            else
            {
                stacks[s[i] - 'a'].Push(i);
            }
        }
        var sb = new StringBuilder();
        for (int i = 0; i < s.Length; i++) if (!removed[i]) sb.Append(s[i]);
        return sb.ToString();
    }
}
