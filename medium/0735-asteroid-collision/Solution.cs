public class Solution
{
    public int[] AsteroidCollision(int[] asteroids)
    {
        var stack = new List<int>();
        foreach (int a in asteroids)
        {
            bool alive = true;
            while (alive && a < 0 && stack.Count > 0 && stack[^1] > 0)
            {
                int top = stack[^1];
                if (top < -a)
                {
                    stack.RemoveAt(stack.Count - 1); // the right-mover explodes, keep checking
                    continue;
                }
                if (top == -a) stack.RemoveAt(stack.Count - 1); // both explode
                alive = false; // the left-mover explodes
            }
            if (alive) stack.Add(a);
        }
        return stack.ToArray();
    }
}
