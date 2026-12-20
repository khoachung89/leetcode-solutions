public class Solution
{
    public bool ReachingPoints(int sx, int sy, int tx, int ty)
    {
        // Walk backwards: the larger coordinate of (tx, ty) must have been made by adding
        // the smaller one, so the parent is unique. Many identical steps in a row are one
        // modulo, as in Euclid's algorithm.
        while (tx >= sx && ty >= sy)
        {
            if (tx == sx && ty == sy) return true;
            if (tx > ty)
            {
                if (ty > sy) tx %= ty;
                else return (tx - sx) % ty == 0; // ty is fixed at sy; tx shrinks in steps of ty
            }
            else if (ty > tx)
            {
                if (tx > sx) ty %= tx;
                else return (ty - sy) % tx == 0;
            }
            else
            {
                return false; // tx == ty has no parent with positive coordinates
            }
        }
        return false;
    }
}
