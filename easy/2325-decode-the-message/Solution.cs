using System.Text;

public class Solution
{
    public string DecodeMessage(string key, string message)
    {
        var table = new char[26]; // cipher letter -> plain letter, '\0' if not seen yet
        char next = 'a';
        foreach (char ch in key)
        {
            if (ch != ' ' && table[ch - 'a'] == '\0') table[ch - 'a'] = next++;
        }
        var sb = new StringBuilder(message.Length);
        foreach (char ch in message) sb.Append(ch == ' ' ? ' ' : table[ch - 'a']);
        return sb.ToString();
    }
}
