import { describe, expect, it } from 'vitest';
import { ArrayStack } from './implementation';

describe('ArrayStack', () => {
  it('follows strict LIFO semantics for push, pop, and peek', () => {
    const stack = new ArrayStack<number>();
    expect(stack.isEmpty()).toBe(true);
    expect(stack.size).toBe(0);
    expect(stack.peek()).toBeUndefined();
    expect(stack.pop()).toBeUndefined();

    expect(stack.push(10)).toBe(1);
    expect(stack.push(20)).toBe(2);
    expect(stack.push(30)).toBe(3);

    expect(stack.isEmpty()).toBe(false);
    expect(stack.size).toBe(3);
    expect(stack.peek()).toBe(30);
    expect(stack.size).toBe(3); // peek does not mutate

    expect(stack.pop()).toBe(30);
    expect(stack.pop()).toBe(20);
    expect(stack.peek()).toBe(10);
    expect(stack.pop()).toBe(10);
    expect(stack.pop()).toBeUndefined();
    expect(stack.isEmpty()).toBe(true);
  });

  it('enforces maxCapacity and throws on stack overflow', () => {
    expect(() => new ArrayStack<number>(0)).toThrow(RangeError);
    expect(() => new ArrayStack<number>(-5)).toThrow(RangeError);

    const bounded = new ArrayStack<string>(2);
    expect(bounded.capacity).toBe(2);
    expect(bounded.isFull()).toBe(false);

    bounded.push('a');
    bounded.push('b');
    expect(bounded.isFull()).toBe(true);
    expect(() => bounded.push('c')).toThrow(RangeError);

    bounded.pop();
    expect(bounded.isFull()).toBe(false);
    bounded.push('c');
    expect(bounded.peek()).toBe('c');
  });

  it('supports clear(), non-mutating toArray(), and LIFO Symbol.iterator', () => {
    const stack = new ArrayStack<number>();
    stack.push(1);
    stack.push(2);
    stack.push(3);

    // LIFO iteration (top -> bottom)
    expect([...stack]).toEqual([3, 2, 1]);

    // toArray returns bottom -> top shallow copy
    const snapshot = stack.toArray();
    expect(snapshot).toEqual([1, 2, 3]);
    snapshot.push(999);
    expect(stack.size).toBe(3);

    stack.clear();
    expect(stack.size).toBe(0);
    expect(stack.isEmpty()).toBe(true);
    expect(stack.peek()).toBeUndefined();
  });
});
