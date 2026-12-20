/**
 * LeetCode calls this class Node; here it is QuadNode (tools/cs/Structures.cs):
 * public class QuadNode { public bool val, isLeaf; public QuadNode topLeft, topRight, bottomLeft, bottomRight; }
 */
public class Solution
{
    public QuadNode Intersect(QuadNode quadTree1, QuadNode quadTree2)
    {
        var a = quadTree1;
        var b = quadTree2;
        // A leaf of ones makes its whole square one; a leaf of zeros leaves the other tree as it is.
        if (a.isLeaf) return a.val ? new QuadNode(true, true) : b;
        if (b.isLeaf) return b.val ? new QuadNode(true, true) : a;
        var tl = Intersect(a.topLeft, b.topLeft);
        var tr = Intersect(a.topRight, b.topRight);
        var bl = Intersect(a.bottomLeft, b.bottomLeft);
        var br = Intersect(a.bottomRight, b.bottomRight);
        // Four leaves with the same value describe a uniform square: merge them into one leaf.
        if (tl.isLeaf && tr.isLeaf && bl.isLeaf && br.isLeaf && tl.val == tr.val && tr.val == bl.val && bl.val == br.val)
            return new QuadNode(tl.val, true);
        return new QuadNode(false, false, tl, tr, bl, br); // an internal node's val may be anything
    }
}
