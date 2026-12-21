public class Solution
{
    public int[] RecoverOrder(int[] order, int[] friends)
    {
        var isFriend = new HashSet<int>(friends);
        return order.Where(x => isFriend.Contains(x)).ToArray();
    }
}
