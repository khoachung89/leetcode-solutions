using System.Text;

public class Solution
{
    public string DefangIPaddr(string address)
    {
        var sb = new StringBuilder(address.Length + 6);
        foreach (char ch in address)
        {
            if (ch == '.') sb.Append("[.]");
            else sb.Append(ch);
        }
        return sb.ToString();
    }
}
