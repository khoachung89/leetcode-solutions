using System.Text;

public class Solution
{
    public string RemoveDuplicateLetters(string s)
    {
        var last = new int[26]; // last position of every letter
        for (int i = 0; i < s.Length; i++) last[s[i] - 'a'] = i;
        var stack = new StringBuilder(); // used as a stack of letters
        var inStack = new bool[26];
        for (int i = 0; i < s.Length; i++)
        {
            char ch = s[i];
            if (inStack[ch - 'a']) continue; // already placed at its best spot
            // Pop bigger letters that will appear again later: placing ch first is smaller.
            while (stack.Length > 0 && stack[^1] > ch && last[stack[^1] - 'a'] > i)
            {
                inStack[stack[^1] - 'a'] = false;
                stack.Length--;
            }
            stack.Append(ch);
            inStack[ch - 'a'] = true;
        }
        return stack.ToString();
    }
}
