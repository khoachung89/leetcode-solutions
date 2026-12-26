# 1603. Design Parking System

**Difficulty:** Easy · **Tags:** Design, Simulation, Counting · [Problem on LeetCode](https://leetcode.com/problems/design-parking-system/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Model a parking lot with a fixed number of big, medium and small slots. Each arriving car has a type and may only use a slot of its own size; report whether it can park, and occupy the slot if it can.

## Idea

Cars never leave and slots of different sizes never mix, so the lot is just three independent counters. Store them in an array indexed by car type (1, 2, 3), which avoids a chain of `if` statements: a car parks when its counter is positive, and parking decrements that counter.

## Steps

1. Constructor: `free = [0, big, medium, small]` (index 0 unused so the car type is the index).
2. `addCar(carType)`: if `free[carType] == 0`, return false.
3. Otherwise decrement `free[carType]` and return true.

## Complexity

- **Time:** O(1) per operation.
- **Space:** O(1).
