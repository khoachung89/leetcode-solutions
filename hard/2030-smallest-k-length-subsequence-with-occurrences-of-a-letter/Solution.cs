using System.Text;

public class Solution
{
    public string SmallestSubsequence(string s, int k, char letter, int repetition)
    {
        int n = s.Length;
        int remaining = 0; // copies of `letter` not yet scanned
        foreach (char ch in s) if (ch == letter) remaining++;
        var stack = new StringBuilder();
        int inStack = 0; // copies of `letter` currently on the stack
        for (int i = 0; i < n; i++)
        {
            char c = s[i];
            // Pop a larger top while we can still fill k characters and keep enough letters.
            while (stack.Length > 0
                   && stack[stack.Length - 1] > c
                   && stack.Length - 1 + (n - i) >= k
                   && (stack[stack.Length - 1] != letter || inStack - 1 + remaining >= repetition))
            {
                if (stack[stack.Length - 1] == letter) inStack--;
                stack.Length--;
            }
            if (stack.Length < k)
            {
                if (c == letter)
                {
                    stack.Append(c);
                    inStack++;
                }
                else if (k - stack.Length > repetition - inStack)
                {
                    // Only take a non-letter if room is left for the letters still needed.
                    stack.Append(c);
                }
            }
            if (c == letter) remaining--;
        }
        return stack.ToString();
    }
}
