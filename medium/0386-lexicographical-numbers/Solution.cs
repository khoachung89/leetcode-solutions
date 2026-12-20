public class Solution
{
    public IList<int> LexicalOrder(int n)
    {
        // Pre-order walk of the digit trie (1, 10, 100, ..., 101, ..., 11, ...), without recursion.
        var result = new List<int>(n);
        int cur = 1;
        for (int i = 0; i < n; i++)
        {
            result.Add(cur);
            if ((long)cur * 10 <= n)
            {
                cur *= 10; // go down to the first child
            }
            else
            {
                // Climb while there is no next sibling (last digit 9, or past n).
                while (cur % 10 == 9 || cur + 1 > n) cur /= 10;
                cur += 1; // next sibling
            }
        }
        return result;
    }
}
