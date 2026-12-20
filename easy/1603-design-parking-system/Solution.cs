public class ParkingSystem
{
    // free[t] = free slots for car type t (1 = big, 2 = medium, 3 = small); index 0 unused
    private readonly int[] free;

    public ParkingSystem(int big, int medium, int small)
    {
        free = new[] { 0, big, medium, small };
    }

    public bool AddCar(int carType)
    {
        if (free[carType] == 0) return false;
        free[carType]--;
        return true;
    }
}
