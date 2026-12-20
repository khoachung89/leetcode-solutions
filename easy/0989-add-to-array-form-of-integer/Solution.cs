public class Solution
{
    public IList<int> AddToArrayForm(int[] num, int k)
    {
        // Grade-school addition from the right; k itself acts as the running carry.
        var result = new List<int>();
        int i = num.Length - 1;
        while (i >= 0 || k > 0)
        {
            if (i >= 0) k += num[i--];
            result.Add(k % 10);
            k /= 10;
        }
        result.Reverse();
        return result;
    }
}
