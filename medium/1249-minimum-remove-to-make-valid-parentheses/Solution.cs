using System.Text;

public class Solution
{
    public string MinRemoveToMakeValid(string s)
    {
        var remove = new bool[s.Length];
        var openIdx = new Stack<int>(); // indexes of '(' still waiting for a partner
        for (int i = 0; i < s.Length; i++)
        {
            if (s[i] == '(') openIdx.Push(i);
            else if (s[i] == ')')
            {
                if (openIdx.Count > 0) openIdx.Pop();
                else remove[i] = true; // ')' with nothing to close
            }
        }
        foreach (int i in openIdx) remove[i] = true; // '(' never closed
        var sb = new StringBuilder(s.Length);
        for (int i = 0; i < s.Length; i++)
            if (!remove[i]) sb.Append(s[i]);
        return sb.ToString();
    }
}
