public class Solution
{
    public bool IsNStraightHand(int[] hand, int groupSize)
    {
        if (hand.Length % groupSize != 0) return false;
        var count = new Dictionary<int, int>();
        foreach (int card in hand) count[card] = count.GetValueOrDefault(card) + 1;
        var keys = count.Keys.ToList();
        keys.Sort();
        foreach (int start in keys)
        {
            int need = count[start];
            if (need == 0) continue;
            // the smallest card left must start `need` groups start, start+1, ..., start+groupSize-1
            for (int v = start; v < start + groupSize; v++)
            {
                int have = count.GetValueOrDefault(v);
                if (have < need) return false;
                count[v] = have - need;
            }
        }
        return true;
    }
}
