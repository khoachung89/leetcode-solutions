using System.Text;

public class Solution
{
    public string Interpret(string command)
    {
        var sb = new StringBuilder();
        int i = 0;
        while (i < command.Length)
        {
            if (command[i] == 'G') { sb.Append('G'); i += 1; }
            else if (command[i + 1] == ')') { sb.Append('o'); i += 2; } // "()"
            else { sb.Append("al"); i += 4; }                           // "(al)"
        }
        return sb.ToString();
    }
}
