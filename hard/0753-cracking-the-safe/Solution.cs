using System.Text;

public class Solution
{
    public string CrackSafe(int n, int k)
    {
        // De Bruijn graph: a node is the last n-1 digits typed (stored as a number in base k),
        // an edge "type digit d" leads to (node * k + d) mod k^(n-1) and stands for one n-digit code.
        // An Euler circuit uses every edge, so every code, exactly once (Hierholzer, iterative).
        int nodes = 1;
        for (int i = 0; i < n - 1; i++) nodes *= k;
        var nextDigit = new int[nodes]; // next unused out-edge of each node
        var stack = new Stack<(int Node, int Digit)>();
        stack.Push((0, -1)); // start at "00..0"
        var digits = new List<int>();
        while (stack.Count > 0)
        {
            var (node, d) = stack.Peek();
            if (nextDigit[node] < k)
            {
                int e = nextDigit[node]++;
                stack.Push(((node * k + e) % nodes, e));
            }
            else
            {
                stack.Pop();
                if (d >= 0) digits.Add(d);
            }
        }
        digits.Reverse();
        var sb = new StringBuilder(new string('0', n - 1));
        foreach (int d in digits) sb.Append((char)('0' + d));
        return sb.ToString();
    }
}
