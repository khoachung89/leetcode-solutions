public class Solution
{
    public int FindKthNumber(int n, int k)
    {
        long cur = 1;
        k -= 1; // we are standing on the 1st number already
        while (k > 0)
        {
            long size = SubtreeSize(n, cur);
            if (size <= k)
            {
                k -= (int)size; // skip the whole subtree, move to the next sibling
                cur += 1;
            }
            else
            {
                k -= 1; // step down into the first child
                cur *= 10;
            }
        }
        return (int)cur;
    }

    // how many numbers in [1, n] start with this prefix (denary trie subtree); long avoids overflow
    private static long SubtreeSize(long n, long prefix)
    {
        long count = 0, first = prefix, last = prefix;
        while (first <= n)
        {
            count += Math.Min(n, last) - first + 1;
            first *= 10;
            last = last * 10 + 9;
        }
        return count;
    }
}
