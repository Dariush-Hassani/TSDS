/**
 * Pure TypeScript Array-backed Stack (LIFO — Last-In, First-Out).
 *
 * Zero UI or visualization dependencies. Backed by a contiguous JS Array
 * operating strictly at the tail (`push` / `pop`) to preserve V8 fast elements
 * and CPU cache locality.
 */
export class ArrayStack<T> implements Iterable<T> {
  private items: T[] = [];
  private readonly maxCapacity: number;

  /**
   * @param maxCapacity Optional upper bound to prevent unbounded memory growth
   * (e.g. Undo/Redo history stacks). Defaults to `Infinity`.
   */
  constructor(maxCapacity: number = Number.POSITIVE_INFINITY) {
    if (maxCapacity <= 0) {
      throw new RangeError('maxCapacity must be a positive number.');
    }
    this.maxCapacity = maxCapacity;
  }

  /** Number of elements currently in the stack. Time: O(1) */
  get size(): number {
    return this.items.length;
  }

  /** Configured maximum capacity. Time: O(1) */
  get capacity(): number {
    return this.maxCapacity;
  }

  /** Returns `true` when the stack holds zero elements. Time: O(1) */
  isEmpty(): boolean {
    return this.items.length === 0;
  }

  /** Returns `true` when `size` has reached `maxCapacity`. Time: O(1) */
  isFull(): boolean {
    return this.items.length >= this.maxCapacity;
  }

  /**
   * Pushes a value onto the top of the stack.
   *
   * Time: O(1) amortized (O(n) rare worst-case when V8 grows the backing FixedArray).
   * Space: O(1) amortized.
   */
  push(value: T): number {
    if (this.isFull()) {
      throw new RangeError(`Stack overflow: capacity limit (${this.maxCapacity}) reached.`);
    }
    return this.items.push(value);
  }

  /**
   * Removes and returns the top element, or `undefined` if empty.
   *
   * Time: O(1)
   * Space: O(1)
   */
  pop(): T | undefined {
    return this.items.pop();
  }

  /**
   * Returns the top element without removing it, or `undefined` if empty.
   *
   * Time: O(1)
   * Space: O(1)
   */
  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  /**
   * Removes all elements and allocates a fresh backing array so V8 can reset
   * Elements Kinds (e.g. back to PACKED_SMI_ELEMENTS) and release GC references.
   *
   * Time: O(1)
   */
  clear(): void {
    this.items = [];
  }

  /**
   * Returns a shallow copy ordered from bottom (index 0) to top (last index).
   *
   * Time: O(n)
   * Space: O(n)
   */
  toArray(): T[] {
    return this.items.slice();
  }

  /**
   * Iterates in LIFO order (from top to bottom) without mutating the stack.
   *
   * Time: O(n)
   */
  *[Symbol.iterator](): IterableIterator<T> {
    for (let i = this.items.length - 1; i >= 0; i--) {
      yield this.items[i] as T;
    }
  }
}
