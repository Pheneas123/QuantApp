import type { MultipleChoiceQuestion } from '../../schema';

export default [
  {
    "id": "s3b-prog-switch-fallthrough",
    "category": "Programming",
    "subcategory": "C++ fundamentals",
    "difficulty": "easy",
    "questionType": "short_calculation",
    "prompt": "In C++20, what does this program print? Assume `<iostream>` is included.\n```cpp\nint main() {\n  int x = 2;\n  switch (x) {\n    case 1: std::cout << \"A\";\n    case 2: std::cout << \"B\";\n    case 3: std::cout << \"C\"; break;\n    default: std::cout << \"D\";\n  }\n}\n```",
    "answers": [
      "`B`",
      "`BC`",
      "`BCD`",
      "`ABC`"
    ],
    "correctAnswer": 1,
    "explanation": "Control jumps to `case 2` and prints `B`. There is no `break`, so execution continues into `case 3` and prints `C`. The `break` then leaves the `switch`, so `D` is not printed. Case labels are entry points; they do not end the previous case.",
    "objectiveIds": [
      "lo-cpp-conversions-control-flow"
    ],
    "knowledgeIds": [
      "prog-switch-fallthrough"
    ],
    "hints": [
      "Find the entry label.",
      "Continue until a `break` is reached."
    ],
    "familyId": "s3b-prog-switch-fallthrough"
  },
  {
    "id": "s3b-prog-signed-unsigned-comparison",
    "category": "Programming",
    "subcategory": "C++ fundamentals",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In C++20 with a 32-bit `int`, what does this program print? Assume `<iostream>` is included.\n```cpp\nint main() {\n  std::cout << (-1 < 1u) << \" \" << (-1 < 1);\n}\n```",
    "answers": [
      "`1 1`",
      "`1 0`",
      "`0 1`",
      "`0 0`"
    ],
    "correctAnswer": 2,
    "explanation": "In the first comparison the `int` operand is converted to `unsigned int`. The value `-1` becomes `4294967295`, which is not less than `1`, so the result is `0`. The second comparison uses two `int` values and gives `1`. The conversion is well defined; the result is surprising but not undefined behaviour.",
    "objectiveIds": [
      "lo-cpp-conversions-control-flow"
    ],
    "knowledgeIds": [
      "prog-signed-unsigned"
    ],
    "hints": [
      "Which common type is used for `int` and `unsigned int`?",
      "Convert `-1` to that type."
    ],
    "familyId": "s3b-prog-signed-unsigned-comparison"
  },
  {
    "id": "s3b-prog-accumulate-initial-type",
    "category": "Programming",
    "subcategory": "C++ STL and algorithms",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In C++20, what does this program print? Assume `<vector>`, `<numeric>` and `<iostream>` are included.\n```cpp\nint main() {\n  std::vector<double> v{0.6, 0.6, 0.6};\n  std::cout << std::accumulate(v.begin(), v.end(), 0);\n}\n```",
    "answers": [
      "`1.8`",
      "`1`",
      "`2`",
      "`0`"
    ],
    "correctAnswer": 3,
    "explanation": "The accumulator has the type of the initial value, here `int`. Each step computes `0 + 0.6` as a `double` and stores it in an `int`, which truncates it to `0`. The final result is therefore `0`. Passing `0.0` makes the accumulator a `double` and gives `1.8`. Truncation happens at every step, not once at the end.",
    "objectiveIds": [
      "lo-cpp-algorithm-contracts"
    ],
    "knowledgeIds": [
      "prog-algorithm-contracts"
    ],
    "hints": [
      "What type does the running total have?",
      "When is each partial sum converted?"
    ],
    "familyId": "s3b-prog-accumulate-initial-type"
  },
  {
    "id": "s3b-prog-sort-comparator-contract",
    "category": "Programming",
    "subcategory": "C++ STL and algorithms",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "In C++20, what is wrong with this call? Assume `<vector>` and `<algorithm>` are included and the statements run inside `main`.\n```cpp\nstd::vector<int> v{3, 1, 3, 2};\nstd::sort(v.begin(), v.end(),\n          [](int a, int b) { return a <= b; });\n```",
    "answers": [
      "Nothing: it is guaranteed to sort in ascending order.",
      "It sorts in descending order.",
      "The comparator returns `true` for equal elements, so the behaviour is undefined.",
      "It fails to compile because a lambda cannot be a comparator."
    ],
    "correctAnswer": 2,
    "explanation": "`std::sort` requires a comparator that induces a strict weak ordering, so `comp(a, a)` must be `false`. With `<=` it is `true`. Violating this precondition makes the behaviour undefined, even if a particular run appears to sort correctly. Using `a < b` fixes the call.",
    "objectiveIds": [
      "lo-cpp-algorithm-contracts"
    ],
    "knowledgeIds": [
      "prog-algorithm-contracts"
    ],
    "hints": [
      "Evaluate the comparator on two equal values.",
      "What does `std::sort` require of its comparator?"
    ],
    "familyId": "s3b-prog-sort-comparator-contract"
  },
  {
    "id": "s3b-prog-member-initialisation-order",
    "category": "Programming",
    "subcategory": "C++ object-oriented programming and memory",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "In C++20, the statement `S s(4);` is executed. Why is initialising `s.a` a bug?\n```cpp\nstruct S {\n  int a;\n  int b;\n  S(int x) : b(x), a(b) {}\n};\n```",
    "answers": [
      "`a` is initialised first, from the still uninitialised `b`.",
      "`b` is initialised first, but `a` receives a reference to it.",
      "Members of type `int` cannot appear in an initialiser list.",
      "`x` is destroyed before the list is evaluated."
    ],
    "correctAnswer": 0,
    "explanation": "Non-static members are initialised in the order in which the class declares them, not in the order of the initialiser list. Here `a` is initialised before `b`, so `a(b)` reads an indeterminate value, which is undefined behaviour. Writing `a(x)` removes the dependency.",
    "objectiveIds": [
      "lo-cpp-object-construction"
    ],
    "knowledgeIds": [
      "prog-member-order"
    ],
    "hints": [
      "Which member is declared first?",
      "What does `b` hold at that moment?"
    ],
    "familyId": "s3b-prog-member-initialisation-order"
  },
  {
    "id": "s3b-prog-nonvirtual-destructor",
    "category": "Programming",
    "subcategory": "C++ object-oriented programming and memory",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "In C++20, what is wrong with this code? Assume `<memory>` and `<vector>` are included.\n```cpp\nstruct Base {\n  virtual int f() const { return 1; }\n};\nstruct Derived : Base {\n  std::vector<int> data{1, 2, 3};\n};\nint main() {\n  std::unique_ptr<Base> p = std::make_unique<Derived>();\n}\n```",
    "answers": [
      "Nothing: the `std::unique_ptr` remembers the original type `Derived`.",
      "`Derived` does not override `f`, so it cannot be instantiated.",
      "The conversion from `unique_ptr<Derived>` to `unique_ptr<Base>` does not compile.",
      "`Base` has no virtual destructor, so destroying `p` has undefined behaviour."
    ],
    "correctAnswer": 3,
    "explanation": "A `std::unique_ptr<Base>` uses `std::default_delete<Base>`, which deletes through a `Base*`. The object is really a `Derived` and the `Base` destructor is not virtual, so the deletion is undefined behaviour. A virtual destructor in `Base` fixes it. A `shared_ptr` created by `make_shared<Derived>` would store the right deleter, but `unique_ptr` does not.",
    "objectiveIds": [
      "lo-cpp-object-construction"
    ],
    "knowledgeIds": [
      "prog-polymorphic-deletion"
    ],
    "hints": [
      "Through which pointer type is the object deleted?",
      "What must the destructor of that type be?"
    ],
    "familyId": "s3b-prog-nonvirtual-destructor"
  },
  {
    "id": "s3b-prog-structured-binding-copy",
    "category": "Programming",
    "subcategory": "Modern C++",
    "difficulty": "easy",
    "questionType": "short_calculation",
    "prompt": "In C++20, what does this program print? Assume `<utility>` and `<iostream>` are included.\n```cpp\nint main() {\n  std::pair<int, int> p{1, 2};\n  auto [a, b] = p;\n  a = 9;\n  auto& [c, d] = p;\n  d = 7;\n  std::cout << p.first << \" \" << p.second;\n}\n```",
    "answers": [
      "`1 7`",
      "`9 7`",
      "`9 2`",
      "`1 2`"
    ],
    "correctAnswer": 0,
    "explanation": "The declaration `auto [a, b]` copies `p`, and `a` names a member of that hidden copy. Assigning `9` leaves `p` unchanged. The declaration `auto& [c, d]` binds to `p` itself, so `d = 7` changes `p.second`. The output is `1 7`.",
    "objectiveIds": [
      "lo-cpp-ranges-bindings"
    ],
    "knowledgeIds": [
      "prog-structured-bindings"
    ],
    "hints": [
      "Does each declaration copy `p` or bind to it?",
      "Apply only the assignments that reach `p`."
    ],
    "familyId": "s3b-prog-structured-binding-copy"
  },
  {
    "id": "s3b-prog-lazy-transform-view",
    "category": "Programming",
    "subcategory": "Modern C++",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In C++20, what does this program print? Assume `<vector>`, `<ranges>` and `<iostream>` are included.\n```cpp\nint main() {\n  std::vector<int> v{1, 2, 3};\n  int calls = 0;\n  auto w = v | std::views::transform(\n      [&calls](int x) { ++calls; return 10 * x; });\n  v[0] = 7;\n  int first = *w.begin();\n  std::cout << first << \" \" << calls;\n}\n```",
    "answers": [
      "`10 3`",
      "`70 1`",
      "`70 3`",
      "`10 1`"
    ],
    "correctAnswer": 1,
    "explanation": "A transform view stores a view of `v` and the function, not computed results. Creating it calls nothing. After `v[0] = 7`, dereferencing the first iterator calls the lambda once on the current value `7` and gives `70`. The other elements are never transformed, so `calls` is `1`.",
    "objectiveIds": [
      "lo-cpp-ranges-bindings"
    ],
    "knowledgeIds": [
      "prog-lazy-views"
    ],
    "hints": [
      "When does the lambda run?",
      "Which element is read, and how often?"
    ],
    "familyId": "s3b-prog-lazy-transform-view"
  },
  {
    "id": "s3b-prog-for-else-no-break",
    "category": "Programming",
    "subcategory": "Python fundamentals",
    "difficulty": "easy",
    "questionType": "short_calculation",
    "prompt": "In Python 3, what does this code print?\n```python\nfor n in [4, 6, 9]:\n    if n % 5 == 0:\n        print(\"hit\", end=\" \")\n        break\nelse:\n    print(\"none\", end=\" \")\nprint(\"done\")\n```",
    "answers": [
      "`done`",
      "`hit done`",
      "`none done`",
      "`none none none done`"
    ],
    "correctAnswer": 2,
    "explanation": "The `else` clause of a `for` loop runs when the loop finishes without `break`. No element is divisible by 5, so `break` never executes and `none` is printed once. The last line then prints `done`. The `else` belongs to the `for`, not to the `if`, so it does not run once for each element.",
    "objectiveIds": [
      "lo-python-scope-control"
    ],
    "knowledgeIds": [
      "prog-python-loop-else"
    ],
    "hints": [
      "Does `break` execute?",
      "Which statement does the `else` belong to?"
    ],
    "familyId": "s3b-prog-for-else-no-break"
  },
  {
    "id": "s3b-prog-unbound-local",
    "category": "Programming",
    "subcategory": "Python fundamentals",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In Python 3, what happens when this code runs?\n```python\nx = 1\ndef f():\n    print(x)\n    x = 2\nf()\n```",
    "answers": [
      "It prints `1` and the global `x` becomes `2`.",
      "It prints `1` and the global `x` stays `1`.",
      "It prints `None`.",
      "It raises `UnboundLocalError` at `print(x)`."
    ],
    "correctAnswer": 3,
    "explanation": "An assignment to `x` anywhere in the body makes `x` local to the whole function, unless it is declared `global` or `nonlocal`. At `print(x)` the local name has no value yet, so Python raises `UnboundLocalError`. It does not fall back to the global variable, even though the assignment is on a later line.",
    "objectiveIds": [
      "lo-python-scope-control"
    ],
    "knowledgeIds": [
      "prog-python-local-scope"
    ],
    "hints": [
      "Is `x` local or global inside `f`?",
      "Does the position of the assignment matter for that decision?"
    ],
    "familyId": "s3b-prog-unbound-local"
  },
  {
    "id": "s3b-prog-equal-numeric-keys",
    "category": "Programming",
    "subcategory": "Python data structures",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In Python 3, what does this code print?\n```python\nd = {1: \"a\", 1.0: \"b\", True: \"c\"}\nprint(len(d), d)\n```",
    "answers": [
      "`3 {1: 'a', 1.0: 'b', True: 'c'}`",
      "`1 {1: 'c'}`",
      "`1 {True: 'c'}`",
      "`2 {1: 'b', True: 'c'}`"
    ],
    "correctAnswer": 1,
    "explanation": "Dictionary keys are matched by hash and equality. In Python `1 == 1.0 == True`, and the three values have the same hash, so they address one entry. Later values replace the stored value, but the original key object `1` is kept. The dictionary is `{1: 'c'}`.",
    "objectiveIds": [
      "lo-python-containers-aliasing"
    ],
    "knowledgeIds": [
      "prog-python-dict-keys"
    ],
    "hints": [
      "Compare the three keys with `==`.",
      "Is the key or the value replaced on a match?"
    ],
    "familyId": "s3b-prog-equal-numeric-keys"
  },
  {
    "id": "s3b-prog-repeated-row-alias",
    "category": "Programming",
    "subcategory": "Python data structures",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In Python 3, what does this code print?\n```python\ngrid = [[0] * 2] * 3\ngrid[0][1] = 5\ngrid[2] = [8, 8]\nprint(grid)\n```",
    "answers": [
      "`[[0, 5], [0, 5], [8, 8]]`",
      "`[[0, 5], [0, 0], [8, 8]]`",
      "`[[8, 8], [8, 8], [8, 8]]`",
      "`[[0, 5], [0, 5], [0, 5]]`"
    ],
    "correctAnswer": 0,
    "explanation": "Repeating the outer list repeats a reference to one inner list. Changing `grid[0][1]` therefore appears in all three rows. Assigning `grid[2]` replaces only the third reference with a new list and does not alter the shared one. Building the rows with a list comprehension gives independent rows.",
    "objectiveIds": [
      "lo-python-containers-aliasing"
    ],
    "knowledgeIds": [
      "prog-python-repetition"
    ],
    "hints": [
      "How many inner list objects exist after the first line?",
      "Distinguish mutating a row from replacing it."
    ],
    "familyId": "s3b-prog-repeated-row-alias"
  },
  {
    "id": "s3b-prog-elementwise-versus-matmul",
    "category": "Programming",
    "subcategory": "NumPy and scientific Python",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In Python 3 with NumPy, what does this code print?\n```python\nimport numpy as np\na = np.array([1, 2])\nA = np.array([[1, 10], [100, 1000]])\nprint((a * A).tolist(), (a @ A).tolist())\n```",
    "answers": [
      "`[[1, 20], [100, 2000]] [201, 2010]`",
      "`[[1, 10], [200, 2000]] [201, 2010]`",
      "`[[1, 20], [100, 2000]] [21, 2100]`",
      "`[201, 2010] [201, 2010]`"
    ],
    "correctAnswer": 0,
    "explanation": "The `*` operator is elementwise. The shape `(2,)` broadcasts as a row, so column 0 is multiplied by 1 and column 1 by 2. The `@` operator treats a one-dimensional left operand as a row vector: $(1\\times1+2\\times100,\\;1\\times10+2\\times1000)=(201,2010)$. The product `A @ a` would give `[21, 2100]`.",
    "objectiveIds": [
      "lo-numpy-dtypes-products"
    ],
    "knowledgeIds": [
      "prog-numpy-products"
    ],
    "hints": [
      "Align the shapes from the right for `*`.",
      "Treat `a` as a row vector on the left of `@`."
    ],
    "familyId": "s3b-prog-elementwise-versus-matmul"
  },
  {
    "id": "s3b-prog-uint8-array-wraparound",
    "category": "Programming",
    "subcategory": "NumPy and scientific Python",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In Python 3 with NumPy, what does this code print?\n```python\nimport numpy as np\na = np.array([200, 10], dtype=np.uint8)\nb = np.array([100, 20], dtype=np.uint8)\nprint((a + b).tolist(), int(a.sum() + b.sum()))\n```",
    "answers": [
      "`[300, 30] 330`",
      "`[255, 30] 330`",
      "`[44, 30] 330`",
      "`[44, 30] 74`"
    ],
    "correctAnswer": 2,
    "explanation": "Adding two `uint8` arrays gives a `uint8` array, so $200+100=300$ is reduced modulo $256$ to $44$. By default, `sum` accumulates small unsigned integers in the platform’s default unsigned integer type, so the two sums are $210$ and $120$ and their total is $330$. Array addition does not saturate at $255$ or promote to a wider type.",
    "objectiveIds": [
      "lo-numpy-dtypes-products"
    ],
    "knowledgeIds": [
      "prog-numpy-integer-dtypes"
    ],
    "hints": [
      "What `dtype` does `a + b` have?",
      "Which type does `sum` use to accumulate small integers?"
    ],
    "familyId": "s3b-prog-uint8-array-wraparound"
  },
  {
    "id": "s3b-prog-quadratic-merge-recurrence",
    "category": "Programming",
    "subcategory": "Algorithms and complexity",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "A recursive algorithm splits an input of size $n$ into two halves, solves both, and combines the results in $n^2$ steps. With $T(1)=1$ and $n$ a power of $2$, what is the tight growth rate of $T(n)=2T(n/2)+n^2$?",
    "answers": [
      "$\\Theta(n\\log n)$",
      "$\\Theta(n^2\\log n)$",
      "$\\Theta(n^3)$",
      "$\\Theta(n^2)$"
    ],
    "correctAnswer": 3,
    "explanation": "At depth $j$ there are $2^j$ subproblems of size $n/2^j$, which contribute $2^j(n/2^j)^2=n^2/2^j$. The level costs form a geometric series bounded by $2n^2$, and the top level alone costs $n^2$, so $T(n)=\\Theta(n^2)$. A logarithmic factor appears when all levels cost the same, as in $2T(n/2)+n$.",
    "objectiveIds": [
      "lo-programming-algorithms-and-complexity"
    ],
    "knowledgeIds": [
      "prog-divide-conquer"
    ],
    "hints": [
      "Compute the total cost at each recursion depth.",
      "Do the level costs grow, stay equal or shrink?"
    ],
    "familyId": "s3b-prog-quadratic-merge-recurrence"
  },
  {
    "id": "s3b-prog-dijkstra-negative-edge",
    "category": "Programming",
    "subcategory": "Algorithms and complexity",
    "difficulty": "hard",
    "questionType": "counterexample_recognition",
    "prompt": "A directed graph has edges $s\\to a$ of weight $2$, $s\\to b$ of weight $3$, $b\\to a$ of weight $-2$ and $a\\to c$ of weight $1$. Dijkstra’s algorithm starts at $s$, finalises each vertex once and never changes a finalised distance. What distance does it report for $c$, and what is the true shortest distance?",
    "answers": [
      "$3$ and $3$",
      "$3$ and $2$",
      "$2$ and $2$",
      "$2$ and $3$"
    ],
    "correctAnswer": 1,
    "explanation": "The algorithm finalises $a$ at $2$, then relaxes $a\\to c$ to give $c$ distance $3$. Vertices $b$ and $c$ are now tied at $3$. Whichever comes first, $a$ is already final, so the path $s\\to b\\to a$ of length $1$ cannot update it. The reported distance is $3$, while $s\\to b\\to a\\to c$ has length $3-2+1=2$. Finalisation is justified only when no later edge can reduce a distance, which nonnegative weights guarantee. There is no negative cycle, so the true distance exists.",
    "objectiveIds": [
      "lo-shortest-path-conditions"
    ],
    "knowledgeIds": [
      "prog-dijkstra-condition"
    ],
    "hints": [
      "List the vertices in the order they are finalised.",
      "Then look for a route to $a$ that is found too late."
    ],
    "familyId": "s3b-prog-dijkstra-negative-edge"
  },
  {
    "id": "s3b-prog-unsigned-countdown",
    "category": "Programming",
    "subcategory": "Debugging and code analysis",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "In C++20, what is wrong with this loop? Assume `<vector>` and `<cstddef>` are included and `v` is a non-empty `std::vector<int>`.\n```cpp\nint s = 0;\nfor (std::size_t i = v.size() - 1; i >= 0; --i) {\n  s += v[i];\n}\n```",
    "answers": [
      "It skips the last element.",
      "It skips the first element.",
      "The condition is always true, and the loop then reads outside `v`.",
      "Nothing: it stops after index $0$."
    ],
    "correctAnswer": 2,
    "explanation": "`std::size_t` is unsigned, so `i >= 0` is always true. After index $0$, `--i` wraps to the largest `size_t` value, which is well defined, but reading `v[i]` there is out of bounds and undefined behaviour. One fix is `for (std::size_t i = v.size(); i-- > 0;)`, which also handles an empty vector.",
    "objectiveIds": [
      "lo-programming-debugging-and-code-analysis"
    ],
    "knowledgeIds": [
      "prog-unsigned-loop"
    ],
    "hints": [
      "What values can `i` take?",
      "What does `--i` give when `i` is `0`?"
    ],
    "familyId": "s3b-prog-unsigned-countdown"
  },
  {
    "id": "s3b-prog-remove-during-iteration",
    "category": "Programming",
    "subcategory": "Debugging and code analysis",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In Python 3, what does this code print?\n```python\nxs = [1, 2, 2, 3]\nfor x in xs:\n    if x == 2:\n        xs.remove(x)\nprint(xs)\n```",
    "answers": [
      "`[1, 3]`",
      "`[1, 2, 3]`",
      "`[1, 2, 2, 3]`",
      "It raises `RuntimeError`."
    ],
    "correctAnswer": 1,
    "explanation": "The loop keeps an index into the same list. At index $1$ it removes the first `2`, and the remaining elements shift left to `[1, 2, 3]`. The next index is $2$, which holds `3`, so the second `2` is never tested. Lists do not detect this change. Iterating over a copy or building a filtered list avoids the skip.",
    "objectiveIds": [
      "lo-programming-debugging-and-code-analysis"
    ],
    "knowledgeIds": [
      "prog-list-mutation-loop"
    ],
    "hints": [
      "Track the index as well as the list.",
      "What moves into the removed position?"
    ],
    "familyId": "s3b-prog-remove-during-iteration"
  },
  {
    "id": "s3b-prog-finite-difference-step",
    "category": "Programming",
    "subcategory": "Numerical and quantitative programming",
    "difficulty": "hard",
    "questionType": "short_calculation",
    "prompt": "A forward difference $\\frac{\\tilde f(x+h)-\\tilde f(x)}h$ uses computed values with absolute error at most $\\delta$, and $|f''|\\le M$ with $\\delta,M>0$. Ignoring rounding in $x+h$ and in the subtraction and division, which $h>0$ minimises the bound $\\frac{Mh}2+\\frac{2\\delta}h$ on the total error?",
    "answers": [
      "$2\\sqrt{\\delta/M}$",
      "$\\sqrt{\\delta/M}$",
      "$2\\delta/M$",
      "The smallest representable $h$"
    ],
    "correctAnswer": 0,
    "explanation": "The truncation error is at most $Mh/2$ by Taylor’s theorem, and the two evaluation errors contribute at most $2\\delta/h$. Setting the derivative $\\frac M2-\\frac{2\\delta}{h^2}$ to zero gives $h=2\\sqrt{\\delta/M}$, where the bound equals $2\\sqrt{\\delta M}$. A very small $h$ makes $2\\delta/h$ large. In double precision with values of order $1$ this suggests $h$ near $10^{-8}$.",
    "objectiveIds": [
      "lo-numerical-error-control"
    ],
    "knowledgeIds": [
      "prog-finite-difference-error"
    ],
    "hints": [
      "One term grows with $h$ and the other shrinks.",
      "Differentiate the bound with respect to $h$."
    ],
    "familyId": "s3b-prog-finite-difference-step"
  },
  {
    "id": "s3b-prog-one-minus-cosine",
    "category": "Programming",
    "subcategory": "Numerical and quantitative programming",
    "difficulty": "medium",
    "questionType": "property_recognition",
    "prompt": "In Python 3 with IEEE-754 double precision, `x = 1e-9` and `math` is imported. Which expression computes $(1-\\cos x)/x^2$ accurately?",
    "answers": [
      "`(1 - math.cos(x)) / x**2`",
      "`1 / x**2 - math.cos(x) / x**2`",
      "`(1 - math.sqrt(1 - math.sin(x)**2)) / x**2`",
      "`2 * math.sin(x / 2)**2 / x**2`"
    ],
    "correctAnswer": 3,
    "explanation": "The identity $1-\\cos x=2\\sin^2(x/2)$ removes the subtraction of nearly equal numbers, and the last expression gives a value close to $\\frac12$. For $x=10^{-9}$, $\\cos x$ differs from $1$ by about $5\\times10^{-19}$, which is below double precision, so `math.cos(x)` rounds to `1.0` and the first two expressions lose all significant digits. The square-root version has the same cancellation.",
    "objectiveIds": [
      "lo-numerical-error-control"
    ],
    "knowledgeIds": [
      "prog-cancellation-identities"
    ],
    "hints": [
      "Which subtraction loses the leading digits?",
      "Use a half-angle identity."
    ],
    "familyId": "s3b-prog-one-minus-cosine"
  }
] satisfies MultipleChoiceQuestion[];
