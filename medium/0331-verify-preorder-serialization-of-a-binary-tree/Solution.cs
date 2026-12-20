public class Solution
{
    public bool IsValidSerialization(string preorder)
    {
        int slots = 1; // open places where a node (or null) may still go
        foreach (var token in preorder.Split(','))
        {
            if (slots == 0) return false; // tree is already complete, extra token
            slots--; // this token fills one slot
            if (token != "#") slots += 2; // a real node opens two child slots
        }
        return slots == 0;
    }
}
