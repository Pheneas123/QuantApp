import type { MultipleChoiceQuestion } from '../../schema';

export default [
  {
    "id": "s3a-prog-decltype-alias",
    "category": "Programming",
    "subcategory": "Modern C++",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In C++20, what does this program print? Assume `<iostream>` is included.\n```cpp\nint main() {\n  int x = 3;\n  decltype(auto) a = x;\n  decltype(auto) b = (x);\n  a = 7;\n  b = 9;\n  std::cout << x << \" \" << a;\n}\n```",
    "answers": [
      "`3 7`",
      "`9 9`",
      "`9 7`",
      "`7 9`"
    ],
    "correctAnswer": 2,
    "explanation": "For the unparenthesised id-expression `x`, `decltype(x)` is its declared type `int`, so `a` is an independent copy. The parenthesised expression `(x)` is an lvalue, making `decltype((x))` `int&`; `b` aliases `x`. Assigning to `a` changes only the copy, while assigning to `b` changes `x` to `9`.",
    "objectiveIds": [
      "lo-cpp-copy-alias-proxy"
    ],
    "knowledgeIds": [
      "prog-decltype-deduction"
    ],
    "hints": [
      "Compare `decltype(x)` and `decltype((x))`.",
      "Track the copied object and the alias separately."
    ],
    "familyId": "s3a-prog-decltype-alias"
  },
  {
    "id": "s3a-prog-temporary-scope",
    "category": "Programming",
    "subcategory": "C++ object-oriented programming and memory",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In C++20, what is the complete output of this program? Assume `<iostream>` is included.\n```cpp\nstruct R {\n  ~R() { std::cout << \"D\"; }\n};\nint main() {\n  {\n    const R& r = R{};\n    std::cout << \"A\";\n  }\n  std::cout << \"B\";\n}\n```",
    "answers": [
      "`DAB`",
      "`ADB`",
      "`ABD`",
      "Undefined behaviour when the inner scope ends."
    ],
    "correctAnswer": 1,
    "explanation": "Direct binding of the local `const` reference to `R{}` extends the temporary’s lifetime to the reference’s enclosing scope. `A` is printed while the object is alive. The temporary is destroyed at the inner closing brace, printing `D`, before `B` is printed. This direct binding is not a reference returned to an already-destroyed local object.",
    "objectiveIds": [
      "lo-programming-c-object-oriented-programming-and-memory"
    ],
    "knowledgeIds": [
      "prog-temporary-extension"
    ],
    "hints": [
      "Identify the scope of the reference that directly binds the temporary.",
      "Place destruction at the end of that scope."
    ],
    "familyId": "s3a-prog-temporary-scope"
  },
  {
    "id": "s3a-prog-bool-proxy",
    "category": "Programming",
    "subcategory": "Debugging and code analysis",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In C++20, what does this program print? Assume `<vector>` and `<iostream>` are included.\n```cpp\nint main() {\n  std::vector<bool> v{false};\n  auto proxy = v[0];\n  bool copy = v[0];\n  proxy = true;\n  std::cout << v[0] << \" \" << copy;\n}\n```",
    "answers": [
      "`0 0`",
      "`1 1`",
      "The assignment is ill-formed.",
      "`1 0`"
    ],
    "correctAnswer": 3,
    "explanation": "For `vector<bool>`, mutable element access returns a proxy reference object. The `auto` keyword preserves that proxy type, so assigning through `proxy` updates the stored bit. Initialising `bool copy` converts the original bit value into an independent `bool`, which stays false. The vector remains alive and does not reallocate, so `proxy` stays usable.",
    "objectiveIds": [
      "lo-cpp-copy-alias-proxy"
    ],
    "knowledgeIds": [
      "prog-bool-proxy"
    ],
    "hints": [
      "Does `auto` deduce `bool` or the type returned by `vector<bool>::operator[]`?",
      "Compare an explicitly converted `bool` with a proxy object."
    ],
    "familyId": "s3a-prog-bool-proxy"
  },
  {
    "id": "s3a-prog-heap-order",
    "category": "Programming",
    "subcategory": "C++ STL and algorithms",
    "difficulty": "medium",
    "questionType": "short_calculation",
    "prompt": "In C++20, what does this program print? Assume `<queue>`, `<vector>`, `<functional>` and `<iostream>` are included.\n```cpp\nint main() {\n  std::priority_queue<int, std::vector<int>, std::greater<int>> q;\n  for (int x : {4, 1, 3}) q.push(x);\n  std::cout << q.top() << \" \";\n  q.pop();\n  q.push(2);\n  std::cout << q.top();\n}\n```",
    "answers": [
      "`4 3`",
      "`1 3`",
      "`1 2`",
      "`4 4`"
    ],
    "correctAnswer": 2,
    "explanation": "The `std::greater<int>` comparator makes the smallest element the top of this priority queue. Initially that is one. Popping removes it, leaving three and four; inserting two makes two the new top. Heap storage order is not insertion order, and `top()` is always checked after the preceding mutations.",
    "objectiveIds": [
      "lo-programming-c-stl-and-algorithms"
    ],
    "knowledgeIds": [
      "prog-priority-queue-order"
    ],
    "hints": [
      "Determine which extreme the comparator places at the top.",
      "Apply `pop()` before the final push."
    ],
    "familyId": "s3a-prog-heap-order"
  },
  {
    "id": "s3a-prog-monotone-stack",
    "category": "Programming",
    "subcategory": "Algorithms and complexity",
    "difficulty": "medium",
    "questionType": "implication",
    "prompt": "In Python 3, `xs` contains $n\\ge1$ real numbers. Comparisons and operations at the end of a list take amortised constant time. What is the tight worst-case runtime of this code?\n```python\nstack = []\nfor x in xs:\n    while stack and stack[-1] > x:\n        stack.pop()\n    stack.append(x)\n```",
    "answers": [
      "$\\Theta(n)$.",
      "$\\Theta(n\\log n)$.",
      "$\\Theta(n^2)$.",
      "$\\Theta(\\log n)$."
    ],
    "correctAnswer": 0,
    "explanation": "Each input element is appended once and can be popped at most once. Across the whole run there are at most $n$ pops, $n$ successful outer passes and at most one terminating `while`-condition check per outer pass, so total work is $O(n)$. Reading and appending all $n$ elements gives $\\Omega(n)$, hence $\\Theta(n)$. Nested syntax alone does not imply quadratic total work.",
    "objectiveIds": [
      "lo-programming-algorithms-and-complexity"
    ],
    "knowledgeIds": [
      "prog-big-o"
    ],
    "hints": [
      "Charge each pop to the earlier append of that same element.",
      "Bound operations across the entire run, not per iteration."
    ],
    "familyId": "s3a-prog-monotone-stack"
  }
] satisfies MultipleChoiceQuestion[];
