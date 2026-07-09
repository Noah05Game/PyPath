/* PyPath curriculum data
 * ------------------------------------------------------------------
 * This is the entire course content, data-driven so it's easy to extend.
 * To add a new course: push a new object into PY_COURSES following the
 * same shape as the examples below. Each unit needs exactly: lessons[5],
 * quiz{questions[]}, test{}.
 *
 * Lesson content block types:
 *   { type:"p", text }                          paragraph (supports **bold**, `code`, *italic*)
 *   { type:"h", text }                           sub-heading
 *   { type:"list", items:[...] }                 bullet list
 *   { type:"callout", style:"tip|warn|info", text }
 *   { type:"code", code, output? }                read-only-ish runnable demo snippet
 *   { type:"exercise", exercise:{...} }           inline auto-checked practice
 *
 * Exercise check types:
 *   { type:"stdout_equals", value }
 *   { type:"stdout_contains", value }
 *   { type:"function_returns", func, cases:[[args,expected], ...] }
 * ------------------------------------------------------------------ */

const PY_COURSES = [
  // ============================================================
  // COURSE 1 — Python Foundations
  // ============================================================
  {
    id: "c1",
    title: "Python Foundations",
    tagline: "Absolute beginner? Start here — no experience needed.",
    emoji: "🌱",
    units: [
      {
        id: "c1u1",
        title: "Getting Started",
        description: "Meet Python and write your first lines of code.",
        lessons: [
          {
            id: "c1u1l1", title: "What Is Python?", xp: 10,
            content: [
              { type: "p", text: "**Python** is one of the most popular programming languages in the world. It powers websites (Instagram, Spotify), data science, AI, automation scripts, and much more." },
              { type: "p", text: "Python is famous for being *readable* — its code looks almost like English, which is why it's a great first language." },
              { type: "callout", style: "tip", text: "Every lesson in this course has a real code editor built in. You can run Python directly in your browser — no installation required." },
              { type: "code", code: "print(\"Hello, world!\")" },
              { type: "p", text: "That single line is a full, valid Python program. `print(...)` displays whatever is inside the parentheses on the screen." }
            ]
          },
          {
            id: "c1u1l2", title: "Your First Program", xp: 10,
            content: [
              { type: "p", text: "Let's write some real code. The `print()` function is how Python communicates with the outside world." },
              { type: "code", code: "print(\"I am learning Python!\")\nprint(\"This is my second line.\")" },
              { type: "p", text: "Each `print()` call outputs on its own new line automatically." },
              { type: "exercise", exercise: {
                id: "c1u1l2-ex1",
                instructions: "Use `print()` to output exactly the text: `Hello, PyPath!`",
                starter: "# Write your code below\n",
                check: { type: "stdout_equals", value: "Hello, PyPath!" },
                hint: "Remember to put your text inside quotes: print(\"...\")",
                successMsg: "You just ran your first real exercise."
              }}
            ]
          },
          {
            id: "c1u1l3", title: "Comments & Readability", xp: 10,
            content: [
              { type: "p", text: "**Comments** are notes in your code that Python ignores when running. They start with `#`." },
              { type: "code", code: "# This is a comment — Python skips this line\nprint(\"This line actually runs\")  # comments can go at the end of a line too" },
              { type: "callout", style: "info", text: "Professional developers write comments to explain *why* code does something, not *what* it does — the code itself should already make the 'what' obvious." },
              { type: "exercise", exercise: {
                id: "c1u1l3-ex1",
                instructions: "Write a comment on line 1 (anything you like), then on line 2 print the text: `Comments are silent`",
                starter: "\n",
                check: { type: "stdout_equals", value: "Comments are silent" },
                hint: "A comment line starts with #, and it produces no output at all."
              }}
            ]
          },
          {
            id: "c1u1l4", title: "Errors Are Feedback", xp: 10,
            content: [
              { type: "p", text: "Every programmer sees errors constantly — even experts. An error (or **traceback**) is Python telling you exactly what went wrong and where." },
              { type: "p", text: "Try running this broken code in the editor below and read the error message:" },
              { type: "code", code: "print(\"missing closing quote)" },
              { type: "callout", style: "warn", text: "Don't fear red error text — it's a map to the fix. Read the last line of the traceback first; it usually names the exact problem (like `SyntaxError` or `NameError`)." },
              { type: "exercise", exercise: {
                id: "c1u1l4-ex1",
                instructions: "The code below has one bug — a missing closing parenthesis. Fix it so it prints: `Fixed it!`",
                starter: "print(\"Fixed it!\"",
                check: { type: "stdout_equals", value: "Fixed it!" },
                hint: "Count your opening and closing parentheses ( )."
              }}
            ]
          },
          {
            id: "c1u1l5", title: "Review: Writing & Running Code", xp: 15,
            content: [
              { type: "p", text: "Let's put it together. You now know how to: run a Python program, use `print()`, and write comments." },
              { type: "exercise", exercise: {
                id: "c1u1l5-ex1",
                instructions: "Write a 3-line program: a comment describing what it does, then two `print()` statements — the first printing `Unit 1` and the second printing `Complete!`",
                starter: "",
                check: { type: "stdout_equals", value: "Unit 1\nComplete!" },
                hint: "Two separate print() calls will each output on their own line."
              }},
              { type: "callout", style: "tip", text: "Next up: a quiz to check your understanding, then a graded test. Both count toward unlocking Unit 2." }
            ]
          }
        ],
        quiz: {
          id: "c1u1-quiz", title: "Getting Started Quiz",
          questions: [
            { question: "What does `print(\"Hi\")` do?", options: ["Saves 'Hi' to a file", "Displays 'Hi' on the screen", "Deletes the variable Hi", "Asks the user a question"], correctIndex: 1, explanation: "print() outputs text to the screen/console." },
            { question: "How do you start a comment in Python?", options: ["//", "#", "<!--", "/*"], correctIndex: 1, explanation: "Python comments start with a hash symbol #." },
            { question: "What is a 'traceback'?", options: ["A type of loop", "A way to undo code", "Python's error report showing what went wrong", "A comment style"], correctIndex: 2, explanation: "A traceback is the error message Python shows when something goes wrong." },
            { question: "Which of these is valid Python code?", options: ["print(\"Hello\")", "print(\"Hello\"", "prnt(\"Hello\")", "PRINT[\"Hello\"]"], correctIndex: 0, explanation: "Only the first option has matching parentheses and correct syntax." },
            { question: "Comments are useful for:", options: ["Making code run faster", "Explaining code to humans; Python ignores them", "Fixing syntax errors automatically", "Printing text to the screen"], correctIndex: 1, explanation: "Comments are for human readers and have zero effect on execution." },
            { question: "If you see a red error message, you should:", options: ["Give up", "Read it — it tells you what and where the problem is", "Restart your computer", "Ignore it, it will go away"], correctIndex: 1, explanation: "Errors are informative feedback, not a dead end." }
          ]
        },
        test: {
          id: "c1u1-test", title: "Unit 1 Test — Introduce Yourself",
          instructions: "Write a program that prints a short 3-line introduction about yourself (or a fictional persona), using at least one comment. For example, print your name, one hobby, and one goal for learning Python — each on its own `print()` line.",
          starter: "# Introduce yourself here\n",
          rubric: [
            "Uses print() at least 3 times, each producing a separate line of output",
            "Includes at least one comment (line starting with #)",
            "Code runs without errors",
            "Output is coherent, readable text (not just random characters)"
          ]
        }
      },
      {
        id: "c1u2",
        title: "Variables & Data Types",
        description: "Store, label, and transform information.",
        lessons: [
          {
            id: "c1u2l1", title: "Variables & Assignment", xp: 10,
            content: [
              { type: "p", text: "A **variable** is a name that points to a value. You create one with `=` (the assignment operator)." },
              { type: "code", code: "name = \"Ava\"\nage = 21\nprint(name)\nprint(age)" },
              { type: "p", text: "Variable names can use letters, numbers, and underscores, but can't start with a number and are case-sensitive (`age` and `Age` are different)." },
              { type: "callout", style: "tip", text: "Use `snake_case` for variable names in Python — e.g. `first_name`, not `firstName` or `FirstName`. This is the community standard (PEP 8)." },
              { type: "exercise", exercise: {
                id: "c1u2l1-ex1",
                instructions: "Create a variable `city` set to `\"Tokyo\"`, then print it.",
                starter: "",
                check: { type: "stdout_equals", value: "Tokyo" },
                hint: "city = \"Tokyo\" then print(city)"
              }}
            ]
          },
          {
            id: "c1u2l2", title: "Numbers & Arithmetic", xp: 10,
            content: [
              { type: "p", text: "Python has two main numeric types: `int` (whole numbers) and `float` (decimals)." },
              { type: "code", code: "a = 7\nb = 2\nprint(a + b)   # addition -> 9\nprint(a - b)   # subtraction -> 5\nprint(a * b)   # multiplication -> 14\nprint(a / b)   # division -> 3.5 (always returns a float)\nprint(a // b)  # floor division -> 3\nprint(a % b)   # modulo (remainder) -> 1\nprint(a ** b)  # exponent -> 49" },
              { type: "callout", style: "info", text: "`/` always gives a float, even if it divides evenly (10 / 2 → 5.0). Use `//` when you want a whole-number result." },
              { type: "exercise", exercise: {
                id: "c1u2l2-ex1",
                instructions: "Create variables `x = 15` and `y = 4`. Print the result of `x % y` (the remainder).",
                starter: "",
                check: { type: "stdout_equals", value: "3" },
                hint: "15 divided by 4 is 3 remainder 3."
              }}
            ]
          },
          {
            id: "c1u2l3", title: "Strings & f-strings", xp: 10,
            content: [
              { type: "p", text: "Text values are called **strings**, written in quotes. You can join text and variables together using an **f-string** — put `f` right before the opening quote." },
              { type: "code", code: "name = \"Sam\"\nscore = 92\nprint(f\"{name} scored {score} points!\")" },
              { type: "p", text: "Anything inside `{ }` in an f-string is evaluated as real Python — you can even do math inside it: `f\"{score + 8} total\"`." },
              { type: "exercise", exercise: {
                id: "c1u2l3-ex1",
                instructions: "Create `item = \"apples\"` and `count = 5`. Use an f-string to print exactly: `I have 5 apples`",
                starter: "",
                check: { type: "stdout_equals", value: "I have 5 apples" },
                hint: "f\"I have {count} {item}\""
              }}
            ]
          },
          {
            id: "c1u2l4", title: "Booleans & Type Conversion", xp: 10,
            content: [
              { type: "p", text: "`bool` is a type with only two values: `True` and `False`. They're the backbone of decision-making in code." },
              { type: "code", code: "is_raining = True\nis_sunny = False\nprint(is_raining)\nprint(type(is_raining))" },
              { type: "p", text: "You can convert between types using `int()`, `float()`, `str()`, and `bool()`." },
              { type: "code", code: "age_text = \"25\"\nage_number = int(age_text)\nprint(age_number + 1)  # 26 — now it's a real number" },
              { type: "callout", style: "warn", text: "`int(\"25\")` works, but `int(\"twenty-five\")` crashes with a ValueError — conversion only works on text that actually looks like a number." },
              { type: "exercise", exercise: {
                id: "c1u2l4-ex1",
                instructions: "Convert the string `\"42\"` into an integer, add 8 to it, and print the result (should print `50`).",
                starter: "raw = \"42\"\n",
                check: { type: "stdout_equals", value: "50" },
                hint: "int(raw) + 8"
              }}
            ]
          },
          {
            id: "c1u2l5", title: "Review: Profile Card", xp: 15,
            content: [
              { type: "p", text: "Time to combine variables, numbers, strings, and f-strings into one mini program." },
              { type: "exercise", exercise: {
                id: "c1u2l5-ex1",
                instructions: "Create variables `name = \"Jordan\"` and `year_born = 2001`. Compute `age = 2026 - year_born`. Print exactly: `Jordan is 25 years old`",
                starter: "",
                check: { type: "stdout_equals", value: "Jordan is 25 years old" },
                hint: "Use an f-string: f\"{name} is {age} years old\""
              }}
            ]
          }
        ],
        quiz: {
          id: "c1u2-quiz", title: "Variables & Data Types Quiz",
          questions: [
            { question: "Which symbol assigns a value to a variable?", options: ["==", "=>", "=", "::"], correctIndex: 2, explanation: "A single = assigns a value." },
            { question: "What does `10 / 2` return in Python?", options: ["5", "5.0", "\"5\"", "Error"], correctIndex: 1, explanation: "The / operator always returns a float." },
            { question: "What does `10 // 3` return?", options: ["3", "3.33", "1", "3.0"], correctIndex: 0, explanation: "// is floor division, dropping the remainder: 3." },
            { question: "Which is a valid f-string?", options: ["print(\"Age: {age}\")", "print(f\"Age: {age}\")", "print(fstring(age))", "print({age})"], correctIndex: 1, explanation: "You need the f prefix directly before the quote." },
            { question: "What will `int(\"7\") + 3` evaluate to?", options: ["\"73\"", "10", "Error", "7.3"], correctIndex: 1, explanation: "int(\"7\") converts to the integer 7, then 7 + 3 = 10." },
            { question: "Which naming style is the Python convention for variables?", options: ["camelCase", "PascalCase", "snake_case", "kebab-case"], correctIndex: 2, explanation: "PEP 8 recommends snake_case for variable names." }
          ]
        },
        test: {
          id: "c1u2-test", title: "Unit 2 Test — Receipt Generator",
          instructions: "Create variables for an item name (string), a price (float), and a quantity (int). Calculate the total cost (price * quantity). Print a small receipt using an f-string, e.g. `3 x Coffee = $10.50`. Use at least one arithmetic operator and one f-string.",
          starter: "item = \"Coffee\"\nprice = 3.50\nquantity = 3\n\n# calculate total and print a receipt line below\n",
          rubric: [
            "Defines variables for item name, price, and quantity",
            "Correctly computes a total using arithmetic (price * quantity)",
            "Uses an f-string (or string formatting) to print a readable receipt line",
            "Code runs without errors and output makes sense"
          ]
        }
      },
      {
        id: "c1u3",
        title: "Control Flow & Loops",
        description: "Make decisions and repeat actions.",
        lessons: [
          {
            id: "c1u3l1", title: "if / elif / else", xp: 10,
            content: [
              { type: "p", text: "`if` statements let your program make decisions. Code inside the block only runs when the condition is `True`." },
              { type: "code", code: "age = 20\nif age >= 18:\n    print(\"You're an adult\")\nelse:\n    print(\"You're a minor\")" },
              { type: "callout", style: "warn", text: "Indentation is not a style choice in Python — it's how Python knows which lines belong to the `if` block. Use 4 spaces consistently." },
              { type: "code", code: "grade = 85\nif grade >= 90:\n    print(\"A\")\nelif grade >= 80:\n    print(\"B\")\nelse:\n    print(\"C or below\")" },
              { type: "exercise", exercise: {
                id: "c1u3l1-ex1",
                instructions: "Create `temp = 30`. If `temp` is greater than 25, print `Hot`, otherwise print `Cool`.",
                starter: "temp = 30\n",
                check: { type: "stdout_equals", value: "Hot" },
                hint: "if temp > 25:\\n    print(\"Hot\")"
              }}
            ]
          },
          {
            id: "c1u3l2", title: "Comparison & Logical Operators", xp: 10,
            content: [
              { type: "p", text: "Comparisons produce booleans: `==` (equal), `!=` (not equal), `<`, `>`, `<=`, `>=`." },
              { type: "p", text: "Logical operators combine conditions: `and`, `or`, `not`." },
              { type: "code", code: "age = 22\nhas_id = True\nif age >= 18 and has_id:\n    print(\"Entry allowed\")\nelse:\n    print(\"Entry denied\")" },
              { type: "callout", style: "info", text: "Common mistake: using `=` instead of `==` inside an `if`. `=` assigns, `==` compares." },
              { type: "exercise", exercise: {
                id: "c1u3l2-ex1",
                instructions: "Create `a = 5` and `b = 10`. Print `True` if `a` is less than `b` AND `b` is less than `20` (just print the boolean result of that combined expression directly).",
                starter: "a = 5\nb = 10\n",
                check: { type: "stdout_equals", value: "True" },
                hint: "print(a < b and b < 20)"
              }}
            ]
          },
          {
            id: "c1u3l3", title: "while Loops", xp: 10,
            content: [
              { type: "p", text: "A `while` loop repeats as long as its condition stays `True`." },
              { type: "code", code: "count = 1\nwhile count <= 5:\n    print(count)\n    count += 1  # same as count = count + 1" },
              { type: "callout", style: "warn", text: "Forgetting to update the loop variable (like `count += 1`) causes an **infinite loop** — a very common beginner bug." },
              { type: "exercise", exercise: {
                id: "c1u3l3-ex1",
                instructions: "Use a while loop to print the numbers 1 through 4, each on its own line.",
                starter: "",
                check: { type: "stdout_equals", value: "1\n2\n3\n4" },
                hint: "Start n = 1, loop while n <= 4, print(n), then n += 1"
              }}
            ]
          },
          {
            id: "c1u3l4", title: "for Loops & range()", xp: 10,
            content: [
              { type: "p", text: "`for` loops iterate over a sequence. `range(n)` generates numbers `0` to `n-1`." },
              { type: "code", code: "for i in range(5):\n    print(i)\n\nfor letter in \"Hi!\":\n    print(letter)" },
              { type: "p", text: "`range(start, stop, step)` gives full control: `range(2, 10, 2)` → 2, 4, 6, 8." },
              { type: "exercise", exercise: {
                id: "c1u3l4-ex1",
                instructions: "Use a for loop with range() to print the numbers 1 through 3 (inclusive), each on its own line.",
                starter: "",
                check: { type: "stdout_equals", value: "1\n2\n3" },
                hint: "for i in range(1, 4): print(i)"
              }}
            ]
          },
          {
            id: "c1u3l5", title: "break, continue & Nested Loops", xp: 15,
            content: [
              { type: "p", text: "`break` exits a loop immediately. `continue` skips to the next iteration." },
              { type: "code", code: "for i in range(10):\n    if i == 3:\n        continue  # skip 3\n    if i == 6:\n        break     # stop entirely at 6\n    print(i)" },
              { type: "p", text: "Loops can be nested — a loop inside another loop — useful for grids, tables, and combinations." },
              { type: "exercise", exercise: {
                id: "c1u3l5-ex1",
                instructions: "Loop through numbers 1 to 10 with a for loop. Skip (continue) even numbers, and stop (break) once you reach 9. Print each number that passes through.",
                starter: "",
                check: { type: "stdout_equals", value: "1\n3\n5\n7" },
                hint: "if num % 2 == 0: continue   /   if num == 9: break"
              }}
            ]
          }
        ],
        quiz: {
          id: "c1u3-quiz", title: "Control Flow & Loops Quiz",
          questions: [
            { question: "What determines which lines belong to an if block in Python?", options: ["Curly braces {}", "Semicolons", "Indentation", "Parentheses"], correctIndex: 2, explanation: "Python uses indentation, not braces, to define code blocks." },
            { question: "What does `==` do?", options: ["Assigns a value", "Compares two values for equality", "Adds two numbers", "Creates a loop"], correctIndex: 1, explanation: "== checks equality; = assigns." },
            { question: "What's the risk of a while loop whose condition never becomes False?", options: ["Syntax error", "Infinite loop", "It auto-stops after 100 runs", "Nothing, it's fine"], correctIndex: 1, explanation: "If the condition never turns False, the loop runs forever." },
            { question: "What does `range(3)` produce?", options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3 only"], correctIndex: 1, explanation: "range(n) yields 0 up to (but not including) n." },
            { question: "What does `continue` do inside a loop?", options: ["Ends the loop completely", "Skips the rest of the current iteration and moves to the next", "Pauses the program", "Restarts the loop from scratch"], correctIndex: 1, explanation: "continue jumps to the next iteration, skipping remaining code in the current one." },
            { question: "Which operator combines two conditions, requiring both to be True?", options: ["or", "not", "and", "=="], correctIndex: 2, explanation: "'and' requires both sides to be True." }
          ]
        },
        test: {
          id: "c1u3-test", title: "Unit 3 Test — FizzBuzz",
          instructions: "Write the classic 'FizzBuzz' program: loop through numbers 1 to 30 (inclusive). For multiples of 3, print 'Fizz'. For multiples of 5, print 'Buzz'. For multiples of both 3 and 5, print 'FizzBuzz'. Otherwise, print the number itself.",
          starter: "for n in range(1, 31):\n    # your logic here\n    pass\n",
          rubric: [
            "Loops through numbers 1 to 30",
            "Correctly prints 'FizzBuzz' for multiples of both 3 and 5 (checked before the individual cases)",
            "Correctly prints 'Fizz' for other multiples of 3, and 'Buzz' for other multiples of 5",
            "Prints the plain number for everything else",
            "Code runs without errors"
          ]
        }
      }
    ]
  },

  // ============================================================
  // COURSE 2 — Core Data & Functions
  // ============================================================
  {
    id: "c2",
    title: "Core Data & Functions",
    tagline: "Organize logic into functions and work with real data structures.",
    emoji: "🧩",
    units: [
      {
        id: "c2u1",
        title: "Functions & Scope",
        description: "Package logic into reusable, testable blocks.",
        lessons: [
          {
            id: "c2u1l1", title: "Defining Functions", xp: 10,
            content: [
              { type: "p", text: "A **function** is a named, reusable block of code. Define one with `def`, and send a result back with `return`." },
              { type: "code", code: "def greet():\n    return \"Hello there!\"\n\nmessage = greet()\nprint(message)" },
              { type: "callout", style: "info", text: "`return` sends a value back to wherever the function was called. `print()` inside a function just displays text — it doesn't give the caller a usable value." },
              { type: "exercise", exercise: {
                id: "c2u1l1-ex1",
                instructions: "Write a function `shout()` that returns the string `\"PYTHON!\"`. Then call it and print the result.",
                starter: "def shout():\n    pass\n\n# call and print below\n",
                check: { type: "stdout_equals", value: "PYTHON!" },
                hint: "def shout():\\n    return \"PYTHON!\"\\nprint(shout())"
              }}
            ]
          },
          {
            id: "c2u1l2", title: "Parameters & Default Args", xp: 10,
            content: [
              { type: "p", text: "Functions can accept **parameters** — inputs that change their behavior." },
              { type: "code", code: "def greet(name, greeting=\"Hello\"):\n    return f\"{greeting}, {name}!\"\n\nprint(greet(\"Mia\"))\nprint(greet(\"Leo\", \"Hey\"))\nprint(greet(name=\"Sam\", greeting=\"Yo\"))" },
              { type: "p", text: "Parameters with `=` are **default arguments** — optional if the caller doesn't supply them." },
              { type: "exercise", exercise: {
                id: "c2u1l2-ex1",
                instructions: "Write a function `power(base, exponent=2)` that returns `base` raised to `exponent` (use `**`). Print `power(3)` and `power(2, 5)` — the outputs should be `9` then `32`, each on its own line.",
                starter: "def power(base, exponent=2):\n    pass\n\n",
                check: { type: "stdout_equals", value: "9\n32" },
                hint: "return base ** exponent"
              }}
            ]
          },
          {
            id: "c2u1l3", title: "Scope: Local vs Global", xp: 10,
            content: [
              { type: "p", text: "Variables created inside a function are **local** — they only exist while that function runs and are invisible outside it." },
              { type: "code", code: "def add(a, b):\n    result = a + b  # local variable\n    return result\n\nprint(add(2, 3))\n# print(result)  <- this would crash: 'result' doesn't exist out here" },
              { type: "callout", style: "warn", text: "Relying on global variables inside functions makes code hard to reason about. Prefer passing values in as parameters and getting results back via return." },
              { type: "exercise", exercise: {
                id: "c2u1l3-ex1",
                instructions: "Write a function `double(n)` that returns `n * 2`, using only a local computation (no global variables). Print `double(21)`.",
                starter: "def double(n):\n    pass\n\n",
                check: { type: "stdout_equals", value: "42" },
                hint: "return n * 2"
              }}
            ]
          },
          {
            id: "c2u1l4", title: "*args and **kwargs", xp: 10,
            content: [
              { type: "p", text: "`*args` collects any number of extra positional arguments into a tuple. `**kwargs` collects extra named arguments into a dictionary." },
              { type: "code", code: "def total(*numbers):\n    return sum(numbers)\n\nprint(total(1, 2, 3))\nprint(total(10, 20, 30, 40))" },
              { type: "p", text: "This pattern is everywhere in professional Python code — especially when wrapping or extending other functions." },
              { type: "exercise", exercise: {
                id: "c2u1l4-ex1",
                instructions: "Write a function `total(*numbers)` that returns the sum of all arguments passed in (use the built-in `sum()`). Print `total(4, 5, 6)`.",
                starter: "def total(*numbers):\n    pass\n\n",
                check: { type: "stdout_equals", value: "15" },
                hint: "return sum(numbers)"
              }}
            ]
          },
          {
            id: "c2u1l5", title: "Review: Reusable Functions", xp: 15,
            content: [
              { type: "p", text: "Let's combine what you've learned: parameters, defaults, and return values." },
              { type: "exercise", exercise: {
                id: "c2u1l5-ex1",
                instructions: "Write a function `bmi(weight_kg, height_m)` that returns weight divided by height squared, rounded to 1 decimal place using `round(value, 1)`. Print `bmi(70, 1.75)` (should print `22.9`).",
                starter: "def bmi(weight_kg, height_m):\n    pass\n\n",
                check: { type: "stdout_equals", value: "22.9" },
                hint: "return round(weight_kg / (height_m ** 2), 1)"
              }}
            ]
          }
        ],
        quiz: {
          id: "c2u1-quiz", title: "Functions & Scope Quiz",
          questions: [
            { question: "What keyword defines a function in Python?", options: ["function", "def", "func", "define"], correctIndex: 1, explanation: "Functions are defined with the `def` keyword." },
            { question: "What does `return` do?", options: ["Prints a value to the screen", "Sends a value back to the caller and ends the function", "Deletes the function", "Loops the function again"], correctIndex: 1, explanation: "return exits the function, handing a value back to the caller." },
            { question: "A parameter with `=value` in the function definition is called a:", options: ["Global variable", "Default argument", "Return statement", "Loop variable"], correctIndex: 1, explanation: "That's a default argument, used when the caller omits it." },
            { question: "Where can a variable created inside a function be used?", options: ["Anywhere in the program", "Only inside that function (local scope)", "Only in the next function called", "Nowhere, it's deleted immediately"], correctIndex: 1, explanation: "Local variables only exist within their function." },
            { question: "What does `*args` let a function do?", options: ["Accept any number of positional arguments", "Return multiple functions", "Import other modules", "Skip parameters entirely"], correctIndex: 0, explanation: "*args collects extra positional arguments into a tuple." },
            { question: "Which is best practice for getting a value out of a function?", options: ["Using a global variable", "print() the value only", "return the value to the caller", "Writing it to a file"], correctIndex: 2, explanation: "return is the standard, predictable way to hand data back to the caller." }
          ]
        },
        test: {
          id: "c2u1-test", title: "Unit 4 Test — Utility Functions",
          instructions: "Write two functions: `is_even(n)` that returns True if n is even, and `average(*numbers)` that returns the average of any number of arguments passed in. Then call both functions with example values and print the results so it's clear they work.",
          starter: "def is_even(n):\n    pass\n\ndef average(*numbers):\n    pass\n\n# call and print results below\n",
          rubric: [
            "is_even(n) correctly returns True/False based on n % 2",
            "average(*numbers) correctly computes the mean of any number of arguments",
            "Both functions are actually called and their results are printed",
            "Code runs without errors"
          ]
        }
      },
      {
        id: "c2u2",
        title: "Strings & Lists",
        description: "Slice, search, and manipulate sequences of data.",
        lessons: [
          {
            id: "c2u2l1", title: "String Slicing & Methods", xp: 10,
            content: [
              { type: "p", text: "Strings are sequences of characters — you can index and slice them like `text[start:stop]`." },
              { type: "code", code: "word = \"Python\"\nprint(word[0])     # 'P'\nprint(word[-1])    # 'n' (negative index counts from the end)\nprint(word[0:3])   # 'Pyt'\nprint(word.upper())\nprint(word.lower())\nprint(word.replace(\"Py\", \"My\"))" },
              { type: "callout", style: "info", text: "Strings are **immutable** — methods like `.upper()` return a *new* string; they never change the original." },
              { type: "exercise", exercise: {
                id: "c2u2l1-ex1",
                instructions: "Create `text = \"hello world\"`. Print it converted to uppercase using `.upper()`.",
                starter: "text = \"hello world\"\n",
                check: { type: "stdout_equals", value: "HELLO WORLD" },
                hint: "print(text.upper())"
              }}
            ]
          },
          {
            id: "c2u2l2", title: "Lists: Creating & Indexing", xp: 10,
            content: [
              { type: "p", text: "A **list** stores an ordered collection of values, which can be changed (mutable)." },
              { type: "code", code: "fruits = [\"apple\", \"banana\", \"cherry\"]\nprint(fruits[0])\nprint(fruits[-1])\nfruits[1] = \"blueberry\"\nprint(fruits)\nprint(len(fruits))" },
              { type: "exercise", exercise: {
                id: "c2u2l2-ex1",
                instructions: "Create a list `nums = [10, 20, 30]`. Print the second element (index 1).",
                starter: "nums = [10, 20, 30]\n",
                check: { type: "stdout_equals", value: "20" },
                hint: "print(nums[1])"
              }}
            ]
          },
          {
            id: "c2u2l3", title: "List Methods", xp: 10,
            content: [
              { type: "p", text: "Lists come with powerful built-in methods." },
              { type: "code", code: "nums = [3, 1, 4, 1, 5]\nnums.append(9)\nprint(nums)          # add to the end\nnums.sort()\nprint(nums)          # sorted in place\nnums.remove(1)\nprint(nums)          # removes the first matching value\nprint(nums.pop())    # removes & returns the last item" },
              { type: "exercise", exercise: {
                id: "c2u2l3-ex1",
                instructions: "Create `nums = [5, 2, 8, 1]`. Sort it with `.sort()`, then print it.",
                starter: "nums = [5, 2, 8, 1]\n",
                check: { type: "stdout_equals", value: "[1, 2, 5, 8]" },
                hint: "nums.sort()\\nprint(nums)"
              }}
            ]
          },
          {
            id: "c2u2l4", title: "Tuples & Immutability", xp: 10,
            content: [
              { type: "p", text: "A **tuple** is like a list, but immutable — once created, it can't be changed. Written with `()`." },
              { type: "code", code: "point = (3, 7)\nprint(point[0])\nx, y = point   # unpacking\nprint(x, y)" },
              { type: "callout", style: "tip", text: "Use tuples for fixed collections that shouldn't change (like coordinates), and lists for collections you plan to modify." },
              { type: "exercise", exercise: {
                id: "c2u2l4-ex1",
                instructions: "Create a tuple `rgb = (255, 0, 128)`. Unpack it into `r, g, b` and print `g` (should print `0`).",
                starter: "rgb = (255, 0, 128)\n",
                check: { type: "stdout_equals", value: "0" },
                hint: "r, g, b = rgb\\nprint(g)"
              }}
            ]
          },
          {
            id: "c2u2l5", title: "Review: Data Manipulation", xp: 15,
            content: [
              { type: "p", text: "Combine string and list skills into one exercise." },
              { type: "exercise", exercise: {
                id: "c2u2l5-ex1",
                instructions: "Create `words = [\"banana\", \"apple\", \"cherry\"]`. Sort the list, then print the first word (should print `apple`).",
                starter: "words = [\"banana\", \"apple\", \"cherry\"]\n",
                check: { type: "stdout_equals", value: "apple" },
                hint: "words.sort()\\nprint(words[0])"
              }}
            ]
          }
        ],
        quiz: {
          id: "c2u2-quiz", title: "Strings & Lists Quiz",
          questions: [
            { question: "What does `\"Python\"[0]` return?", options: ["'P'", "'n'", "'Python'", "Error"], correctIndex: 0, explanation: "Indexing starts at 0, so [0] is the first character 'P'." },
            { question: "What does `word[-1]` give you?", options: ["The first character", "An error, negative indexes don't exist", "The last character", "The whole string reversed"], correctIndex: 2, explanation: "Negative indexes count from the end; -1 is the last character." },
            { question: "Are Python strings mutable (changeable in place)?", options: ["Yes", "No, they're immutable", "Only in loops", "Only with .upper()"], correctIndex: 1, explanation: "Strings are immutable; methods return new strings." },
            { question: "Which method adds an item to the end of a list?", options: [".add()", ".append()", ".push()", ".insert(0)"], correctIndex: 1, explanation: ".append() adds to the end of a list." },
            { question: "What's the key difference between a list and a tuple?", options: ["Tuples can hold numbers, lists can't", "Lists are mutable, tuples are immutable", "There is no difference", "Tuples can only hold 2 items"], correctIndex: 1, explanation: "Lists can be changed after creation; tuples cannot." },
            { question: "What does `len([1,2,3])` return?", options: ["2", "3", "1", "Error"], correctIndex: 1, explanation: "len() returns the number of items — 3." }
          ]
        },
        test: {
          id: "c2u2-test", title: "Unit 5 Test — Word Stats",
          instructions: "Given a list of words, write code that: (1) prints the total number of words, (2) prints the longest word, (3) prints all words converted to uppercase as a list. Use the provided `words` list.",
          starter: "words = [\"python\", \"is\", \"an\", \"incredible\", \"language\"]\n\n# 1. print the total number of words\n# 2. print the longest word\n# 3. print all words uppercased as a list\n",
          rubric: [
            "Correctly prints the count of words in the list",
            "Correctly determines and prints the longest word (e.g. using max(words, key=len))",
            "Correctly prints an uppercased version of every word (e.g. via a loop or list comprehension)",
            "Code runs without errors"
          ]
        }
      },
      {
        id: "c2u3",
        title: "Dictionaries, Sets & Comprehensions",
        description: "The data structures behind most real Python programs.",
        lessons: [
          {
            id: "c2u3l1", title: "Dictionaries Basics", xp: 10,
            content: [
              { type: "p", text: "A **dictionary** stores `key: value` pairs — perfect for labeled data." },
              { type: "code", code: "person = {\"name\": \"Ana\", \"age\": 30}\nprint(person[\"name\"])\nperson[\"age\"] = 31\nperson[\"city\"] = \"Lima\"\nprint(person)" },
              { type: "exercise", exercise: {
                id: "c2u3l1-ex1",
                instructions: "Create a dict `car = {\"make\": \"Toyota\", \"year\": 2020}`. Print the value of `\"make\"`.",
                starter: "car = {\"make\": \"Toyota\", \"year\": 2020}\n",
                check: { type: "stdout_equals", value: "Toyota" },
                hint: "print(car[\"make\"])"
              }}
            ]
          },
          {
            id: "c2u3l2", title: "Dictionary Methods & Iteration", xp: 10,
            content: [
              { type: "p", text: "Use `.get()` for safe lookups, and loop with `.items()`, `.keys()`, or `.values()`." },
              { type: "code", code: "scores = {\"Ana\": 90, \"Leo\": 85}\nprint(scores.get(\"Ana\"))\nprint(scores.get(\"Zoe\", \"not found\"))  # default if missing\nfor name, score in scores.items():\n    print(name, score)" },
              { type: "callout", style: "tip", text: "`.get(key, default)` never crashes on a missing key — safer than `dict[key]` when you're not sure the key exists." },
              { type: "exercise", exercise: {
                id: "c2u3l2-ex1",
                instructions: "Given `scores = {\"Ana\": 90, \"Leo\": 85}`, use `.get()` to print the score for `\"Sam\"`, defaulting to `0` if missing.",
                starter: "scores = {\"Ana\": 90, \"Leo\": 85}\n",
                check: { type: "stdout_equals", value: "0" },
                hint: "print(scores.get(\"Sam\", 0))"
              }}
            ]
          },
          {
            id: "c2u3l3", title: "Sets & Set Operations", xp: 10,
            content: [
              { type: "p", text: "A **set** stores unique, unordered values — great for removing duplicates and comparing groups." },
              { type: "code", code: "a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a | b)   # union\nprint(a & b)   # intersection\nprint(a - b)   # difference\n\nnums = [1, 2, 2, 3, 3, 3]\nprint(set(nums))  # duplicates removed" },
              { type: "exercise", exercise: {
                id: "c2u3l3-ex1",
                instructions: "Create `nums = [1, 1, 2, 2, 3]`. Convert it to a set, then print the length of that set using `len()` (should print `3`).",
                starter: "nums = [1, 1, 2, 2, 3]\n",
                check: { type: "stdout_equals", value: "3" },
                hint: "print(len(set(nums)))"
              }}
            ]
          },
          {
            id: "c2u3l4", title: "Comprehensions", xp: 10,
            content: [
              { type: "p", text: "A **list comprehension** builds a new list in one readable line." },
              { type: "code", code: "squares = [n ** 2 for n in range(1, 6)]\nprint(squares)\n\nevens = [n for n in range(10) if n % 2 == 0]\nprint(evens)" },
              { type: "p", text: "The same idea works for dictionaries: `{k: v for k, v in ...}`." },
              { type: "exercise", exercise: {
                id: "c2u3l4-ex1",
                instructions: "Use a list comprehension to build a list of the squares of 1 through 5, then print it. Expected: `[1, 4, 9, 16, 25]`",
                starter: "",
                check: { type: "stdout_equals", value: "[1, 4, 9, 16, 25]" },
                hint: "print([n**2 for n in range(1, 6)])"
              }}
            ]
          },
          {
            id: "c2u3l5", title: "Review: Data Wrangling", xp: 15,
            content: [
              { type: "p", text: "Combine dictionaries and comprehensions — a very common real-world pattern." },
              { type: "exercise", exercise: {
                id: "c2u3l5-ex1",
                instructions: "Given `prices = {\"tea\": 3, \"coffee\": 5, \"juice\": 4}`, use a dict comprehension to build a new dict with a 10% discount applied (value * 0.9), then print the discounted price for `\"coffee\"` (should print `4.5`).",
                starter: "prices = {\"tea\": 3, \"coffee\": 5, \"juice\": 4}\n",
                check: { type: "stdout_equals", value: "4.5" },
                hint: "discounted = {k: v * 0.9 for k, v in prices.items()}\\nprint(discounted[\"coffee\"])"
              }}
            ]
          }
        ],
        quiz: {
          id: "c2u3-quiz", title: "Dictionaries, Sets & Comprehensions Quiz",
          questions: [
            { question: "How do you access the value for key \"name\" in dict `d`?", options: ["d.name", "d[\"name\"]", "d(name)", "d->name"], correctIndex: 1, explanation: "Square-bracket syntax with the key retrieves the value." },
            { question: "What does `d.get(\"x\", 0)` do if \"x\" isn't in `d`?", options: ["Crashes with KeyError", "Returns None always", "Returns 0 (the default)", "Adds \"x\" to the dict"], correctIndex: 2, explanation: ".get() returns the provided default instead of crashing." },
            { question: "What is a defining feature of a Python set?", options: ["It keeps items in insertion order with duplicates", "It stores only unique, unordered values", "It's identical to a list", "It requires keys and values"], correctIndex: 1, explanation: "Sets automatically drop duplicates and have no guaranteed order." },
            { question: "What does `[n*2 for n in range(3)]` produce?", options: ["[0, 2, 4]", "[2, 4, 6]", "[0, 1, 2]", "Error"], correctIndex: 0, explanation: "range(3) is 0,1,2; doubled: 0,2,4." },
            { question: "Which operator gives the intersection of two sets `a` and `b`?", options: ["a + b", "a & b", "a | b", "a * b"], correctIndex: 1, explanation: "& returns items present in both sets." },
            { question: "A list comprehension is best described as:", options: ["A way to delete lists", "A concise way to build a new list from an iterable", "A type of dictionary", "A loop that never ends"], correctIndex: 1, explanation: "Comprehensions build new lists (or dicts/sets) concisely." }
          ]
        },
        test: {
          id: "c2u3-test", title: "Unit 6 Test — Inventory Report",
          instructions: "Given the dictionary `inventory` mapping item names to quantities, write code that: (1) prints the total quantity of all items combined (using sum() over .values()), (2) prints a list of item names (using a list comprehension) that have a quantity less than 5 (low stock).",
          starter: "inventory = {\"pens\": 12, \"notebooks\": 3, \"staplers\": 2, \"folders\": 20}\n\n# 1. print total quantity across all items\n# 2. print a list of item names with quantity < 5\n",
          rubric: [
            "Correctly computes and prints the total quantity across all items",
            "Correctly identifies and prints low-stock item names (quantity < 5) via a comprehension or loop",
            "Code runs without errors",
            "Uses dictionary iteration appropriately (.values(), .items(), or .keys())"
          ]
        }
      }
    ]
  },

  // ============================================================
  // COURSE 3 — Robust & Object-Oriented Python
  // ============================================================
  {
    id: "c3",
    title: "Robust & Object-Oriented Python",
    tagline: "Handle failure gracefully and model real-world things with classes.",
    emoji: "🏗️",
    units: [
      {
        id: "c3u1",
        title: "Errors, Exceptions & Files",
        description: "Write code that survives contact with the real world.",
        lessons: [
          {
            id: "c3u1l1", title: "Common Errors & Tracebacks", xp: 10,
            content: [
              { type: "p", text: "Knowing common error types helps you debug fast:" },
              { type: "list", items: [
                "`SyntaxError` — invalid Python grammar (typos, missing colons)",
                "`NameError` — using a variable that doesn't exist",
                "`TypeError` — using a value in a way its type doesn't support (e.g. `\"5\" + 5`)",
                "`ValueError` — right type, wrong value (e.g. `int(\"hello\")`)",
                "`IndexError` — accessing a list index that doesn't exist",
                "`KeyError` — accessing a dict key that doesn't exist"
              ]},
              { type: "code", code: "nums = [1, 2, 3]\nprint(nums[10])  # IndexError" },
              { type: "exercise", exercise: {
                id: "c3u1l1-ex1",
                instructions: "This code has a bug causing a NameError. Fix it so it prints `5`.",
                starter: "value = 5\nprint(valeu)",
                check: { type: "stdout_equals", value: "5" },
                hint: "Check the spelling of the variable name in print()."
              }}
            ]
          },
          {
            id: "c3u1l2", title: "try / except / finally", xp: 10,
            content: [
              { type: "p", text: "Wrap risky code in `try` to catch errors gracefully instead of crashing." },
              { type: "code", code: "try:\n    n = int(\"not a number\")\nexcept ValueError:\n    print(\"That wasn't a valid number!\")\nfinally:\n    print(\"This always runs, error or not.\")" },
              { type: "callout", style: "tip", text: "Catch specific exception types (`except ValueError:`) rather than a bare `except:` — it keeps you from accidentally hiding real bugs." },
              { type: "exercise", exercise: {
                id: "c3u1l2-ex1",
                instructions: "Use try/except to attempt `int(\"abc\")`. If it raises a ValueError, print `Invalid number`.",
                starter: "",
                check: { type: "stdout_equals", value: "Invalid number" },
                hint: "try:\\n    int(\"abc\")\\nexcept ValueError:\\n    print(\"Invalid number\")"
              }}
            ]
          },
          {
            id: "c3u1l3", title: "Raising Custom Exceptions", xp: 10,
            content: [
              { type: "p", text: "Use `raise` to signal an error condition in your own code." },
              { type: "code", code: "def withdraw(balance, amount):\n    if amount > balance:\n        raise ValueError(\"Insufficient funds\")\n    return balance - amount\n\ntry:\n    withdraw(100, 500)\nexcept ValueError as e:\n    print(f\"Error: {e}\")" },
              { type: "exercise", exercise: {
                id: "c3u1l3-ex1",
                instructions: "Write a function `check_age(age)` that raises `ValueError(\"Too young\")` if age < 18, otherwise returns `\"OK\"`. Call it with 15 inside a try/except, and print the error message on failure (should print `Too young`).",
                starter: "def check_age(age):\n    pass\n\n",
                check: { type: "stdout_equals", value: "Too young" },
                hint: "except ValueError as e: print(e)"
              }}
            ]
          },
          {
            id: "c3u1l4", title: "Reading & Writing Files", xp: 10,
            content: [
              { type: "p", text: "Python's built-in `open()` reads and writes files. The `with` statement automatically closes the file for you." },
              { type: "code", code: "with open(\"notes.txt\", \"w\") as f:\n    f.write(\"Hello from Python!\\n\")\n    f.write(\"Second line.\")\n\nwith open(\"notes.txt\", \"r\") as f:\n    content = f.read()\n    print(content)" },
              { type: "callout", style: "info", text: "In this browser sandbox, files are written to a virtual in-memory filesystem — the same code works identically on your own computer." },
              { type: "exercise", exercise: {
                id: "c3u1l4-ex1",
                instructions: "Write `\"Data saved\"` to a file called `log.txt`, then read it back and print its contents.",
                starter: "",
                check: { type: "stdout_equals", value: "Data saved" },
                hint: "with open('log.txt','w') as f: f.write('Data saved')\\nwith open('log.txt') as f: print(f.read())"
              }}
            ]
          },
          {
            id: "c3u1l5", title: "Working with JSON", xp: 15,
            content: [
              { type: "p", text: "**JSON** is the universal format for structured data — used by nearly every web API. Python's `json` module converts between JSON text and Python dicts/lists." },
              { type: "code", code: "import json\n\ndata = {\"name\": \"Kai\", \"skills\": [\"Python\", \"SQL\"]}\ntext = json.dumps(data)\nprint(text)\n\nparsed = json.loads(text)\nprint(parsed[\"skills\"][0])" },
              { type: "exercise", exercise: {
                id: "c3u1l5-ex1",
                instructions: "Import `json`. Convert the dict `{\"status\": \"ok\", \"code\": 200}` to a JSON string with `json.dumps()` and print it.",
                starter: "import json\ndata = {\"status\": \"ok\", \"code\": 200}\n",
                check: { type: "stdout_equals", value: "{\"status\": \"ok\", \"code\": 200}" },
                hint: "print(json.dumps(data))"
              }}
            ]
          }
        ],
        quiz: {
          id: "c3u1-quiz", title: "Errors, Exceptions & Files Quiz",
          questions: [
            { question: "Which error occurs from accessing a list index that doesn't exist?", options: ["KeyError", "IndexError", "TypeError", "NameError"], correctIndex: 1, explanation: "Out-of-range list access raises IndexError." },
            { question: "What is the purpose of `try`/`except`?", options: ["To make code run faster", "To catch and handle errors gracefully instead of crashing", "To define a function", "To create a loop"], correctIndex: 1, explanation: "try/except lets you handle anticipated errors without crashing the program." },
            { question: "What does `raise ValueError(\"msg\")` do?", options: ["Silently logs a message", "Deliberately triggers an exception with that message", "Prints 'msg' and continues", "Creates a new variable called msg"], correctIndex: 1, explanation: "raise triggers an exception intentionally." },
            { question: "What's the advantage of `with open(...) as f:` over plain `open()`?", options: ["It's faster to type", "It automatically closes the file afterward", "It only works with JSON", "It prevents all errors"], correctIndex: 1, explanation: "The with-block guarantees the file is closed even if an error occurs." },
            { question: "What does `json.dumps(data)` do?", options: ["Loads JSON from a file", "Converts a Python object into a JSON string", "Deletes JSON data", "Converts JSON text into a Python object"], correctIndex: 1, explanation: "dumps = 'dump string' — Python object to JSON text." },
            { question: "What does `json.loads(text)` do?", options: ["Converts JSON text into a Python object", "Converts a Python object into JSON text", "Writes text to a file", "Deletes a variable"], correctIndex: 0, explanation: "loads = 'load string' — JSON text to Python object." }
          ]
        },
        test: {
          id: "c3u1-test", title: "Unit 7 Test — Safe Divider",
          instructions: "Write a function `safe_divide(a, b)` that returns `a / b`, but if `b` is 0, catches the `ZeroDivisionError` and returns the string `\"Cannot divide by zero\"` instead of crashing. Call the function with a few examples (including dividing by zero) and print the results.",
          starter: "def safe_divide(a, b):\n    pass\n\n# call it with a few examples and print results\n",
          rubric: [
            "safe_divide correctly returns the division result for valid inputs",
            "safe_divide catches ZeroDivisionError and returns the friendly message instead of crashing",
            "The function is actually called and results are printed, including a divide-by-zero case",
            "Code runs without errors"
          ]
        }
      },
      {
        id: "c3u2",
        title: "OOP I — Classes & Objects",
        description: "Model real things with classes, the core of professional Python.",
        lessons: [
          {
            id: "c3u2l1", title: "Classes, Objects & __init__", xp: 10,
            content: [
              { type: "p", text: "A **class** is a blueprint for creating objects. `__init__` runs automatically when you create a new object, setting up its initial state." },
              { type: "code", code: "class Dog:\n    def __init__(self, name, breed):\n        self.name = name\n        self.breed = breed\n\nmy_dog = Dog(\"Rex\", \"Labrador\")\nprint(my_dog.name)\nprint(my_dog.breed)" },
              { type: "callout", style: "info", text: "`self` refers to the specific object being created or used. It's always the first parameter of instance methods." },
              { type: "exercise", exercise: {
                id: "c3u2l1-ex1",
                instructions: "Create a class `Book` with `__init__(self, title)` storing `self.title`. Create a `Book(\"Dune\")` and print its `.title`.",
                starter: "class Book:\n    pass\n\n",
                check: { type: "stdout_equals", value: "Dune" },
                hint: "def __init__(self, title): self.title = title"
              }}
            ]
          },
          {
            id: "c3u2l2", title: "Instance Methods", xp: 10,
            content: [
              { type: "p", text: "Methods are functions defined inside a class that operate on `self` (the object)." },
              { type: "code", code: "class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def bark(self):\n        return f\"{self.name} says Woof!\"\n\nrex = Dog(\"Rex\")\nprint(rex.bark())" },
              { type: "exercise", exercise: {
                id: "c3u2l2-ex1",
                instructions: "Add a method `greet(self)` to class `Person` that returns `f\"Hi, I'm {self.name}\"`. Create `Person(\"Zoe\")` and print `greet()`'s result.",
                starter: "class Person:\n    def __init__(self, name):\n        self.name = name\n\n    def greet(self):\n        pass\n\n",
                check: { type: "stdout_equals", value: "Hi, I'm Zoe" },
                hint: "return f\"Hi, I'm {self.name}\""
              }}
            ]
          },
          {
            id: "c3u2l3", title: "Class Variables vs Instance Variables", xp: 10,
            content: [
              { type: "p", text: "A **class variable** is shared by every object of that class. An **instance variable** (like `self.name`) is unique to each object." },
              { type: "code", code: "class Dog:\n    species = \"Canis familiaris\"  # class variable — shared\n\n    def __init__(self, name):\n        self.name = name  # instance variable — unique per dog\n\na = Dog(\"Rex\")\nb = Dog(\"Fido\")\nprint(a.species, b.species)\nprint(a.name, b.name)" },
              { type: "exercise", exercise: {
                id: "c3u2l3-ex1",
                instructions: "Create class `Counter` with a class variable `total = 0`. In `__init__`, increment `Counter.total` by 1. Create three `Counter()` objects, then print `Counter.total` (should print `3`).",
                starter: "class Counter:\n    total = 0\n    def __init__(self):\n        pass\n\n",
                check: { type: "stdout_equals", value: "3" },
                hint: "Counter.total += 1 inside __init__"
              }}
            ]
          },
          {
            id: "c3u2l4", title: "Encapsulation & Properties", xp: 10,
            content: [
              { type: "p", text: "A leading underscore (`_balance`) signals 'internal use only' by convention. `@property` lets you expose controlled, computed access to an attribute." },
              { type: "code", code: "class Account:\n    def __init__(self, balance):\n        self._balance = balance\n\n    @property\n    def balance(self):\n        return self._balance\n\n    def deposit(self, amount):\n        self._balance += amount\n\nacc = Account(100)\nacc.deposit(50)\nprint(acc.balance)  # accessed like an attribute, no ()" },
              { type: "exercise", exercise: {
                id: "c3u2l4-ex1",
                instructions: "Class `Temperature` stores `self._celsius`. Add a `@property` named `celsius` that returns `self._celsius`. Create `Temperature(25)` (write `__init__`) and print `.celsius`.",
                starter: "class Temperature:\n    def __init__(self, celsius):\n        pass\n\n    @property\n    def celsius(self):\n        pass\n\n",
                check: { type: "stdout_equals", value: "25" },
                hint: "self._celsius = celsius in __init__; return self._celsius in the property"
              }}
            ]
          },
          {
            id: "c3u2l5", title: "Review: Build a Class System", xp: 15,
            content: [
              { type: "p", text: "Bring it together: state, methods, and a class variable." },
              { type: "exercise", exercise: {
                id: "c3u2l5-ex1",
                instructions: "Create class `BankAccount` with `__init__(self, owner, balance=0)`, and a method `deposit(self, amount)` that adds to `self.balance` and returns the new balance. Create an account for `\"Kim\"` with balance 0, deposit 150, and print the result.",
                starter: "class BankAccount:\n    def __init__(self, owner, balance=0):\n        pass\n\n    def deposit(self, amount):\n        pass\n\n",
                check: { type: "stdout_equals", value: "150" },
                hint: "self.balance += amount; return self.balance"
              }}
            ]
          }
        ],
        quiz: {
          id: "c3u2-quiz", title: "OOP I Quiz",
          questions: [
            { question: "What does `__init__` do in a class?", options: ["Deletes an object", "Runs automatically to set up a new object's initial state", "Defines a class variable", "Converts the class to a string"], correctIndex: 1, explanation: "__init__ is the constructor, run when a new object is created." },
            { question: "What does `self` refer to inside a method?", options: ["The class itself", "The specific object the method was called on", "A global variable", "The parent class"], correctIndex: 1, explanation: "self refers to the current instance (object)." },
            { question: "Class variables are:", options: ["Unique to each object", "Shared across all instances of the class", "Only usable inside __init__", "The same as local variables"], correctIndex: 1, explanation: "Class variables are shared by every instance unless overridden." },
            { question: "What does `@property` let you do?", options: ["Make a method callable without parentheses, like an attribute", "Delete a class", "Create a new class", "Import a module"], correctIndex: 0, explanation: "@property exposes a method as if it were a plain attribute." },
            { question: "A leading underscore like `_balance` conventionally means:", options: ["It's a constant", "It's meant for internal/private use", "It's a class variable", "It causes an error"], correctIndex: 1, explanation: "It's a convention signaling 'internal use', not enforced by Python." },
            { question: "How do you create ('instantiate') an object from class `Dog`?", options: ["new Dog()", "Dog.create()", "Dog()", "make Dog"], correctIndex: 2, explanation: "Calling the class like a function creates an instance: Dog()." }
          ]
        },
        test: {
          id: "c3u2-test", title: "Unit 8 Test — Simple Class System",
          instructions: "Design a class `Product` with `__init__(self, name, price, quantity)`. Add a method `total_value(self)` that returns `price * quantity`. Create at least two Product objects and print each one's total value using an f-string that includes the product name.",
          starter: "class Product:\n    def __init__(self, name, price, quantity):\n        pass\n\n    def total_value(self):\n        pass\n\n# create products and print their total values\n",
          rubric: [
            "Product class correctly stores name, price, and quantity",
            "total_value() correctly returns price * quantity",
            "At least two Product objects are created and their total values are printed clearly",
            "Code runs without errors"
          ]
        }
      },
      {
        id: "c3u3",
        title: "OOP II & Modules",
        description: "Inheritance, dunder methods, and organizing bigger programs.",
        lessons: [
          {
            id: "c3u3l1", title: "Inheritance", xp: 10,
            content: [
              { type: "p", text: "A class can **inherit** from another, reusing its behavior and adding/overriding what's different." },
              { type: "code", code: "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return \"...\"\n\nclass Cat(Animal):\n    def speak(self):\n        return f\"{self.name} says Meow\"\n\nc = Cat(\"Milo\")\nprint(c.speak())" },
              { type: "exercise", exercise: {
                id: "c3u3l1-ex1",
                instructions: "Class `Shape` has method `describe(self)` returning `\"A shape\"`. Create class `Circle(Shape)` that overrides `describe` to return `\"A circle\"`. Print `Circle().describe()`.",
                starter: "class Shape:\n    def describe(self):\n        return \"A shape\"\n\nclass Circle(Shape):\n    pass\n\n",
                check: { type: "stdout_equals", value: "A circle" },
                hint: "Override describe(self) inside Circle to return \"A circle\""
              }}
            ]
          },
          {
            id: "c3u3l2", title: "Polymorphism & super()", xp: 10,
            content: [
              { type: "p", text: "**Polymorphism** means different classes can be used interchangeably if they share an interface (like `.speak()`). `super()` calls the parent class's version of a method." },
              { type: "code", code: "class Animal:\n    def __init__(self, name):\n        self.name = name\n\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)  # reuse the parent's setup\n        self.breed = breed\n\nd = Dog(\"Rex\", \"Husky\")\nprint(d.name, d.breed)" },
              { type: "exercise", exercise: {
                id: "c3u3l2-ex1",
                instructions: "Class `Vehicle` has `__init__(self, wheels)` storing `self.wheels`. Create `Car(Vehicle)` with `__init__(self, brand)` that calls `super().__init__(4)` then sets `self.brand = brand`. Create `Car(\"Toyota\")` and print `.wheels`.",
                starter: "class Vehicle:\n    def __init__(self, wheels):\n        self.wheels = wheels\n\nclass Car(Vehicle):\n    def __init__(self, brand):\n        pass\n\n",
                check: { type: "stdout_equals", value: "4" },
                hint: "super().__init__(4)"
              }}
            ]
          },
          {
            id: "c3u3l3", title: "Dunder Methods", xp: 10,
            content: [
              { type: "p", text: "'Dunder' (double underscore) methods let your objects work with Python's built-in syntax — `print()`, `==`, `len()`, and more." },
              { type: "code", code: "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    def __str__(self):\n        return f\"Point({self.x}, {self.y})\"\n    def __eq__(self, other):\n        return self.x == other.x and self.y == other.y\n\np1 = Point(1, 2)\np2 = Point(1, 2)\nprint(p1)          # uses __str__\nprint(p1 == p2)     # uses __eq__" },
              { type: "exercise", exercise: {
                id: "c3u3l3-ex1",
                instructions: "Class `Money` stores `self.amount`. Add `__str__(self)` returning `f\"${self.amount}\"`. Create `Money(20)` and `print()` it directly.",
                starter: "class Money:\n    def __init__(self, amount):\n        self.amount = amount\n\n    def __str__(self):\n        pass\n\n",
                check: { type: "stdout_equals", value: "$20" },
                hint: "return f\"${self.amount}\""
              }}
            ]
          },
          {
            id: "c3u3l4", title: "Modules & Imports", xp: 10,
            content: [
              { type: "p", text: "A **module** is just a Python file. `import` brings code from one file (or the standard library) into another, keeping big projects organized." },
              { type: "code", code: "import math\nprint(math.sqrt(16))\nprint(math.pi)\n\nfrom random import randint\nprint(randint(1, 6))  # simulate a dice roll" },
              { type: "callout", style: "tip", text: "`from module import name` brings a specific function/value directly into scope, so you can use it without the `module.` prefix." },
              { type: "exercise", exercise: {
                id: "c3u3l4-ex1",
                instructions: "Import the `math` module and print `math.sqrt(64)` (should print `8.0`).",
                starter: "",
                check: { type: "stdout_equals", value: "8.0" },
                hint: "import math\\nprint(math.sqrt(64))"
              }}
            ]
          },
          {
            id: "c3u3l5", title: "The Standard Library Tour", xp: 15,
            content: [
              { type: "p", text: "Python ships with a huge 'batteries included' standard library. A few essentials:" },
              { type: "list", items: [
                "`math` — sqrt, floor, ceil, pi, trig functions",
                "`random` — randint, choice, shuffle",
                "`datetime` — dates and times",
                "`collections` — Counter, defaultdict, and other specialized containers",
                "`os` / `pathlib` — filesystem paths and operations",
                "`json` — encode/decode JSON (you've already used this!)"
              ]},
              { type: "code", code: "from collections import Counter\nwords = [\"a\", \"b\", \"a\", \"c\", \"a\", \"b\"]\ncounts = Counter(words)\nprint(counts)\nprint(counts.most_common(1))" },
              { type: "exercise", exercise: {
                id: "c3u3l5-ex1",
                instructions: "Import `Counter` from `collections`. Count the letters in the list `list(\"mississippi\")` and print the most common one with `.most_common(1)`.",
                starter: "from collections import Counter\n",
                check: { type: "stdout_contains", value: "'i', 4" },
                hint: "counts = Counter(list(\"mississippi\"))\\nprint(counts.most_common(1))"
              }}
            ]
          }
        ],
        quiz: {
          id: "c3u3-quiz", title: "OOP II & Modules Quiz",
          questions: [
            { question: "What does inheritance let a class do?", options: ["Delete other classes", "Reuse and extend behavior from a parent class", "Run faster", "Avoid using self"], correctIndex: 1, explanation: "Inheritance lets a subclass reuse and override its parent's behavior." },
            { question: "What does `super().__init__(...)` typically do?", options: ["Deletes the parent class", "Calls the parent class's constructor to reuse its setup logic", "Creates a completely new class", "Is only valid outside of __init__"], correctIndex: 1, explanation: "super() gives access to the parent class, commonly used to reuse __init__." },
            { question: "Which dunder method controls what `print(obj)` displays?", options: ["__print__", "__repr__ only, never __str__", "__str__", "__display__"], correctIndex: 2, explanation: "__str__ defines the human-readable string representation used by print()." },
            { question: "What is a Python 'module'?", options: ["A type of loop", "A Python file whose code can be imported elsewhere", "A built-in error type", "A class method"], correctIndex: 1, explanation: "A module is simply a .py file that can be imported." },
            { question: "Which import style lets you call `sqrt(16)` directly, without `math.` prefix?", options: ["import math", "from math import sqrt", "import sqrt from math", "require('math')"], correctIndex: 1, explanation: "from module import name brings that name directly into scope." },
            { question: "`Counter` (from `collections`) is most useful for:", options: ["Sorting strings", "Counting occurrences of items in an iterable", "Reading files", "Making HTTP requests"], correctIndex: 1, explanation: "Counter tallies how many times each item appears." }
          ]
        },
        test: {
          id: "c3u3-test", title: "Unit 9 Test — Shape Hierarchy",
          instructions: "Create a base class `Shape` with a method `area(self)` returning 0. Create subclasses `Square(Shape)` (takes `side` in `__init__`, overrides `area()` to return `side ** 2`) and `Rectangle(Shape)` (takes `width, height`, overrides `area()` to return `width * height`). Create one of each and print their areas using an f-string.",
          starter: "class Shape:\n    def area(self):\n        return 0\n\nclass Square(Shape):\n    pass\n\nclass Rectangle(Shape):\n    pass\n\n# create instances and print their areas\n",
          rubric: [
            "Square correctly overrides area() to return side squared",
            "Rectangle correctly overrides area() to return width * height",
            "Both classes properly inherit from Shape",
            "Instances are created and their areas are printed clearly",
            "Code runs without errors"
          ]
        }
      }
    ]
  },

  // ============================================================
  // COURSE 4 — Professional Python
  // ============================================================
  {
    id: "c4",
    title: "Professional Python",
    tagline: "The techniques and habits that separate hobbyists from professionals.",
    emoji: "🚀",
    units: [
      {
        id: "c4u1",
        title: "Functional Python",
        description: "Lambdas, higher-order functions, generators, and decorators.",
        lessons: [
          {
            id: "c4u1l1", title: "Lambda Functions", xp: 10,
            content: [
              { type: "p", text: "A **lambda** is a small, anonymous, one-line function — handy for short throwaway logic." },
              { type: "code", code: "square = lambda x: x ** 2\nprint(square(5))\n\npairs = [(1, \"b\"), (3, \"a\"), (2, \"c\")]\npairs.sort(key=lambda p: p[1])\nprint(pairs)" },
              { type: "exercise", exercise: {
                id: "c4u1l1-ex1",
                instructions: "Create a lambda `add = lambda a, b: a + b` and print `add(4, 5)` (should print `9`).",
                starter: "",
                check: { type: "stdout_equals", value: "9" },
                hint: "add = lambda a, b: a + b\\nprint(add(4, 5))"
              }}
            ]
          },
          {
            id: "c4u1l2", title: "map, filter & reduce", xp: 10,
            content: [
              { type: "p", text: "These built-ins apply a function across a whole sequence without writing an explicit loop." },
              { type: "code", code: "nums = [1, 2, 3, 4, 5]\ndoubled = list(map(lambda n: n * 2, nums))\nprint(doubled)\n\nevens = list(filter(lambda n: n % 2 == 0, nums))\nprint(evens)\n\nfrom functools import reduce\ntotal = reduce(lambda a, b: a + b, nums)\nprint(total)" },
              { type: "callout", style: "info", text: "In modern Python, list comprehensions are often preferred over map/filter for readability — but you'll see all three constantly in real codebases." },
              { type: "exercise", exercise: {
                id: "c4u1l2-ex1",
                instructions: "Given `nums = [1, 2, 3, 4, 5, 6]`, use `filter()` with a lambda to keep only numbers greater than 3, convert to a list, and print it.",
                starter: "nums = [1, 2, 3, 4, 5, 6]\n",
                check: { type: "stdout_equals", value: "[4, 5, 6]" },
                hint: "list(filter(lambda n: n > 3, nums))"
              }}
            ]
          },
          {
            id: "c4u1l3", title: "Generators & yield", xp: 10,
            content: [
              { type: "p", text: "A **generator** produces values one at a time, on demand, instead of building a whole list in memory at once — essential for large or infinite sequences." },
              { type: "code", code: "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nfor num in countdown(3):\n    print(num)" },
              { type: "callout", style: "tip", text: "`yield` pauses the function, remembering exactly where it left off, and resumes next time a value is requested." },
              { type: "exercise", exercise: {
                id: "c4u1l3-ex1",
                instructions: "Write a generator function `evens_up_to(n)` that yields even numbers from 2 up to and including n. Loop over `evens_up_to(8)` and print each value.",
                starter: "def evens_up_to(n):\n    pass\n\n",
                check: { type: "stdout_equals", value: "2\n4\n6\n8" },
                hint: "for i in range(2, n+1):\\n    if i % 2 == 0:\\n        yield i"
              }}
            ]
          },
          {
            id: "c4u1l4", title: "Decorators", xp: 10,
            content: [
              { type: "p", text: "A **decorator** wraps a function to add behavior before/after it runs, without changing its code — used everywhere in professional frameworks (Flask, FastAPI, pytest)." },
              { type: "code", code: "def shout(func):\n    def wrapper(*args, **kwargs):\n        result = func(*args, **kwargs)\n        return result.upper()\n    return wrapper\n\n@shout\ndef greet(name):\n    return f\"hello, {name}\"\n\nprint(greet(\"ada\"))" },
              { type: "exercise", exercise: {
                id: "c4u1l4-ex1",
                instructions: "Write a decorator `double_it` that makes a function's numeric return value doubled. Apply it to `def get_five(): return 5` with `@double_it`, then print `get_five()` (should print `10`).",
                starter: "def double_it(func):\n    def wrapper(*args, **kwargs):\n        pass\n    return wrapper\n\n@double_it\ndef get_five():\n    return 5\n\n",
                check: { type: "stdout_equals", value: "10" },
                hint: "return func(*args, **kwargs) * 2"
              }}
            ]
          },
          {
            id: "c4u1l5", title: "Review: Functional Refactor", xp: 15,
            content: [
              { type: "p", text: "Combine map/filter-style thinking into a single pipeline." },
              { type: "exercise", exercise: {
                id: "c4u1l5-ex1",
                instructions: "Given `nums = [3, 8, 1, 9, 4, 12]`, use a list comprehension to build a list of only the numbers greater than 5, doubled. Print the result. Expected: `[16, 18, 24]`",
                starter: "nums = [3, 8, 1, 9, 4, 12]\n",
                check: { type: "stdout_equals", value: "[16, 18, 24]" },
                hint: "[n*2 for n in nums if n > 5]"
              }}
            ]
          }
        ],
        quiz: {
          id: "c4u1-quiz", title: "Functional Python Quiz",
          questions: [
            { question: "A lambda function is best described as:", options: ["A loop that never ends", "A small, anonymous, one-expression function", "A type of class", "A built-in error"], correctIndex: 1, explanation: "Lambdas are concise, unnamed functions limited to a single expression." },
            { question: "What does `map(func, iterable)` do?", options: ["Filters items out of the iterable", "Applies func to every item and returns the results", "Sorts the iterable", "Deletes the iterable"], correctIndex: 1, explanation: "map() applies a function across every item, producing transformed results." },
            { question: "What makes `yield` different from `return`?", options: ["yield ends the function permanently like return", "yield pauses the function, letting it resume later, producing a generator", "yield only works on strings", "There is no difference"], correctIndex: 1, explanation: "yield pauses execution and resumes on the next request for a value." },
            { question: "What is a decorator primarily used for?", options: ["Formatting print statements", "Wrapping a function to add behavior without modifying its code", "Declaring variables", "Importing modules"], correctIndex: 1, explanation: "Decorators wrap functions to extend or modify behavior transparently." },
            { question: "Which symbol applies a decorator to a function?", options: ["#", "@", "&", "%"], correctIndex: 1, explanation: "@decorator_name goes directly above the function definition." },
            { question: "`filter(func, iterable)` returns:", options: ["Only the items where func(item) is True", "A single combined value", "The iterable reversed", "A sorted copy"], correctIndex: 0, explanation: "filter() keeps only the items for which the function returns a truthy value." }
          ]
        },
        test: {
          id: "c4u1-test", title: "Unit 10 Test — Functional Pipeline",
          instructions: "Given the list `words = [\"kiwi\", \"fig\", \"banana\", \"pear\", \"watermelon\"]`, write a function `process(words)` that returns a list containing the uppercase version of every word with more than 3 letters, using functional style (map/filter and/or a comprehension). Call it and print the result.",
          starter: "words = [\"kiwi\", \"fig\", \"banana\", \"pear\", \"watermelon\"]\n\ndef process(words):\n    pass\n\nprint(process(words))\n",
          rubric: [
            "process() correctly filters out words with 3 or fewer letters",
            "process() correctly uppercases the remaining words",
            "Returns a list (not just prints inside the function)",
            "Code runs without errors and prints a sensible result"
          ]
        }
      },
      {
        id: "c4u2",
        title: "Testing, Debugging & Algorithms",
        description: "Verify your code works and reason about performance.",
        lessons: [
          {
            id: "c4u2l1", title: "Debugging Strategies & assert", xp: 10,
            content: [
              { type: "p", text: "`assert` checks that a condition is true and crashes loudly with an `AssertionError` if not — a fast way to catch bugs during development." },
              { type: "code", code: "def add(a, b):\n    return a + b\n\nassert add(2, 3) == 5\nassert add(-1, 1) == 0\nprint(\"All assertions passed!\")" },
              { type: "callout", style: "tip", text: "When debugging, add `print()` statements to inspect variable values at key points — simple, but extremely effective." },
              { type: "exercise", exercise: {
                id: "c4u2l1-ex1",
                instructions: "Write a function `square(n)` returning `n * n`. Add an assert checking `square(4) == 16`, then print `\"Passed\"`.",
                starter: "def square(n):\n    pass\n\n",
                check: { type: "stdout_equals", value: "Passed" },
                hint: "assert square(4) == 16\\nprint(\"Passed\")"
              }}
            ]
          },
          {
            id: "c4u2l2", title: "Unit Testing Concepts", xp: 10,
            content: [
              { type: "p", text: "Professional Python projects use the `unittest` (built-in) or `pytest` (popular third-party) frameworks to organize automated tests. The core idea: write small functions that assert expected behavior, and run them all automatically." },
              { type: "code", code: "import unittest\n\ndef add(a, b):\n    return a + b\n\nclass TestAdd(unittest.TestCase):\n    def test_positive(self):\n        self.assertEqual(add(2, 3), 5)\n    def test_negative(self):\n        self.assertEqual(add(-1, -1), -2)\n\n# In a real project this runs via: python -m unittest\nsuite = unittest.TestLoader().loadTestsFromTestCase(TestAdd)\nrunner = unittest.TextTestRunner(verbosity=0)\nresult = runner.run(suite)\nprint(\"Tests passed!\" if result.wasSuccessful() else \"Tests failed\")" },
              { type: "exercise", exercise: {
                id: "c4u2l2-ex1",
                instructions: "Write `def multiply(a, b): return a * b`. Then write assert statements checking `multiply(3, 4) == 12` and `multiply(0, 5) == 0`. Print `\"OK\"` if both pass.",
                starter: "def multiply(a, b):\n    pass\n\n",
                check: { type: "stdout_equals", value: "OK" },
                hint: "assert multiply(3,4)==12\\nassert multiply(0,5)==0\\nprint(\"OK\")"
              }}
            ]
          },
          {
            id: "c4u2l3", title: "Big-O & Why Efficiency Matters", xp: 10,
            content: [
              { type: "p", text: "**Big-O notation** describes how an algorithm's runtime grows as input size grows. Common classes, fastest to slowest:" },
              { type: "list", items: [
                "O(1) — constant time, e.g. dict lookup by key",
                "O(log n) — logarithmic, e.g. binary search",
                "O(n) — linear, e.g. scanning a list once",
                "O(n log n) — typical of good sorting algorithms",
                "O(n²) — nested loops over the same data, e.g. naive duplicate-checking"
              ]},
              { type: "code", code: "# O(n^2): nested loop compares every pair\ndef has_duplicate_slow(items):\n    for i in range(len(items)):\n        for j in range(len(items)):\n            if i != j and items[i] == items[j]:\n                return True\n    return False\n\n# O(n): a set lookup is ~O(1), so scanning once is O(n) overall\ndef has_duplicate_fast(items):\n    seen = set()\n    for item in items:\n        if item in seen:\n            return True\n        seen.add(item)\n    return False\n\nprint(has_duplicate_fast([1, 2, 3, 2]))" },
              { type: "exercise", exercise: {
                id: "c4u2l3-ex1",
                instructions: "Write `has_duplicate(items)` using a set for O(n) performance, returning True if any value repeats. Print `has_duplicate([1,2,3,4,5,3])` (should print `True`).",
                starter: "def has_duplicate(items):\n    pass\n\n",
                check: { type: "stdout_equals", value: "True" },
                hint: "Use a set to track seen items."
              }}
            ]
          },
          {
            id: "c4u2l4", title: "Searching & Sorting", xp: 10,
            content: [
              { type: "p", text: "**Binary search** finds a value in a *sorted* list in O(log n) by repeatedly halving the search range." },
              { type: "code", code: "def binary_search(items, target):\n    low, high = 0, len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target:\n            return mid\n        elif items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n\nprint(binary_search([1, 3, 5, 7, 9, 11], 7))" },
              { type: "callout", style: "info", text: "Python's built-in `sorted()` uses Timsort, an efficient O(n log n) sorting algorithm — you rarely need to implement sorting by hand in real projects." },
              { type: "exercise", exercise: {
                id: "c4u2l4-ex1",
                instructions: "Complete `binary_search(items, target)` returning the index of target, or -1 if not found. Print `binary_search([2,4,6,8,10], 10)` (should print `4`).",
                starter: "def binary_search(items, target):\n    low, high = 0, len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target:\n            return mid\n        elif items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n\n",
                check: { type: "stdout_equals", value: "4" },
                hint: "The starter code is already correct — just call and print it."
              }}
            ]
          },
          {
            id: "c4u2l5", title: "Recursion", xp: 15,
            content: [
              { type: "p", text: "A **recursive** function calls itself on a smaller version of the problem, until it reaches a **base case** that stops the recursion." },
              { type: "code", code: "def factorial(n):\n    if n <= 1:       # base case\n        return 1\n    return n * factorial(n - 1)  # recursive case\n\nprint(factorial(5))  # 120" },
              { type: "callout", style: "warn", text: "Every recursive function needs a base case — without one, it recurses forever and crashes with a RecursionError." },
              { type: "exercise", exercise: {
                id: "c4u2l5-ex1",
                instructions: "Write a recursive function `fib(n)` returning the nth Fibonacci number (fib(0)=0, fib(1)=1, fib(n)=fib(n-1)+fib(n-2)). Print `fib(7)` (should print `13`).",
                starter: "def fib(n):\n    pass\n\n",
                check: { type: "stdout_equals", value: "13" },
                hint: "if n <= 1: return n\\nreturn fib(n-1) + fib(n-2)"
              }}
            ]
          }
        ],
        quiz: {
          id: "c4u2-quiz", title: "Testing, Debugging & Algorithms Quiz",
          questions: [
            { question: "What does `assert condition` do if the condition is False?", options: ["Nothing, it's ignored", "Raises an AssertionError", "Prints a warning and continues", "Fixes the condition automatically"], correctIndex: 1, explanation: "A failing assert immediately raises AssertionError." },
            { question: "Why do professional developers write automated tests?", options: ["To make code run faster", "To catch bugs automatically and confirm code behaves as expected, especially after changes", "It's required by Python syntax", "To replace comments"], correctIndex: 1, explanation: "Automated tests verify correctness and prevent regressions." },
            { question: "What does O(n) roughly mean?", options: ["Runtime grows exponentially with input size", "Runtime is constant regardless of input size", "Runtime grows proportionally with input size", "Runtime is always instant"], correctIndex: 2, explanation: "O(n) means runtime scales linearly with the size of the input." },
            { question: "Binary search requires the input list to be:", options: ["Sorted", "Unsorted", "A dictionary", "Empty"], correctIndex: 0, explanation: "Binary search only works correctly on sorted data." },
            { question: "What must every recursive function have to avoid infinite recursion?", options: ["A while loop", "A base case that stops the recursion", "A decorator", "A class"], correctIndex: 1, explanation: "The base case is what eventually stops the recursive calls." },
            { question: "Which is generally faster for membership checks (`x in ...`) on large data: a list or a set?", options: ["A list", "A set", "They're identical", "Neither supports membership checks"], correctIndex: 1, explanation: "Set membership checks are ~O(1) on average; list checks are O(n)." }
          ]
        },
        test: {
          id: "c4u2-test", title: "Unit 11 Test — Tested Utility Module",
          instructions: "Write a function `is_palindrome(text)` that returns True if a string reads the same forwards and backwards (ignore case). Then write at least 3 assert statements testing it with different inputs (including at least one True and one False case), and print 'All tests passed' if none of the asserts fail.",
          starter: "def is_palindrome(text):\n    pass\n\n# write assert statements below, then print a success message\n",
          rubric: [
            "is_palindrome correctly handles case-insensitivity",
            "is_palindrome correctly identifies both palindromes and non-palindromes",
            "At least 3 meaningful assert statements are included, covering different cases",
            "A success message prints only if all assertions pass",
            "Code runs without errors"
          ]
        }
      },
      {
        id: "c4u3",
        title: "Capstone: Building Real Projects",
        description: "Structure, tooling, and a final project to prove your skills.",
        lessons: [
          {
            id: "c4u3l1", title: "Project Structure & __main__", xp: 10,
            content: [
              { type: "p", text: "The `if __name__ == \"__main__\":` guard lets a file be both a reusable module *and* a runnable script — code inside it only runs when the file is executed directly, not when imported." },
              { type: "code", code: "def main():\n    print(\"Running as the main program\")\n\nif __name__ == \"__main__\":\n    main()" },
              { type: "callout", style: "tip", text: "Real Python projects are organized into folders with modules, a clear entry point, and often a `requirements.txt` listing dependencies — you'll see this pattern in nearly every serious repository." },
              { type: "exercise", exercise: {
                id: "c4u3l1-ex1",
                instructions: "Write a function `main()` that prints `\"App started\"`. Call it inside an `if __name__ == \"__main__\":` guard.",
                starter: "def main():\n    pass\n\n",
                check: { type: "stdout_equals", value: "App started" },
                hint: "if __name__ == \"__main__\":\\n    main()"
              }}
            ]
          },
          {
            id: "c4u3l2", title: "Building Command-Line Tools", xp: 10,
            content: [
              { type: "p", text: "Real CLI tools parse arguments with the standard library's `argparse`. Here's the shape you'll see everywhere (note: this cell demonstrates the pattern — in this browser sandbox we simulate the parsed values directly since there's no real command line)." },
              { type: "code", code: "import argparse\n\nparser = argparse.ArgumentParser(description=\"Greet someone\")\nparser.add_argument(\"name\", help=\"Name to greet\")\nparser.add_argument(\"--shout\", action=\"store_true\", help=\"Uppercase the greeting\")\n\n# Normally: args = parser.parse_args()  (reads sys.argv)\n# Here we simulate the parsed result:\nargs = parser.parse_args([\"Ada\", \"--shout\"])\ngreeting = f\"Hello, {args.name}!\"\nprint(greeting.upper() if args.shout else greeting)" },
              { type: "exercise", exercise: {
                id: "c4u3l2-ex1",
                instructions: "Write a function `build_greeting(name, shout=False)` that returns `f\"Hello, {name}!\"`, uppercased if `shout` is True. Print `build_greeting(\"Kai\", True)`.",
                starter: "def build_greeting(name, shout=False):\n    pass\n\n",
                check: { type: "stdout_equals", value: "HELLO, KAI!" },
                hint: "greeting = f\"Hello, {name}!\"\\nreturn greeting.upper() if shout else greeting"
              }}
            ]
          },
          {
            id: "c4u3l3", title: "Virtual Environments & pip", xp: 10,
            content: [
              { type: "p", text: "On your own machine (outside this browser sandbox), you'll manage project dependencies with these standard tools:" },
              { type: "list", items: [
                "`python -m venv .venv` — create an isolated virtual environment for a project",
                "`.venv\\Scripts\\activate` (Windows) or `source .venv/bin/activate` (Mac/Linux) — activate it",
                "`pip install requests` — install a third-party package into the active environment",
                "`pip freeze > requirements.txt` — record exact installed versions for teammates",
                "`pip install -r requirements.txt` — reproduce that exact environment elsewhere"
              ]},
              { type: "callout", style: "warn", text: "Never install project dependencies globally on your system Python — always use a virtual environment per project to avoid version conflicts between projects." },
              { type: "exercise", exercise: {
                id: "c4u3l3-ex1",
                instructions: "This is conceptual — no venv exists in-browser. Just print the exact pip command used to install the 'requests' package: `pip install requests`",
                starter: "",
                check: { type: "stdout_equals", value: "pip install requests" },
                hint: "print(\"pip install requests\")"
              }}
            ]
          },
          {
            id: "c4u3l4", title: "Reading Docs & Debugging Like a Pro", xp: 10,
            content: [
              { type: "p", text: "Professional developers don't memorize everything — they know how to find answers fast:" },
              { type: "list", items: [
                "Read the **official docs** first (docs.python.org) — they're precise and authoritative",
                "Use `help(function)` or `dir(object)` directly in Python to inspect anything",
                "Reproduce bugs with the smallest possible example before fixing",
                "Read tracebacks bottom-to-top: the last line is usually the actual error",
                "Search error messages verbatim — someone has almost certainly hit it before"
              ]},
              { type: "code", code: "print(help(str.strip))\nprint(dir([]))  # lists every method available on a list object" },
              { type: "exercise", exercise: {
                id: "c4u3l4-ex1",
                instructions: "Use `dir(str)` to list string methods, then print whether `\"upper\"` is in that list (should print `True`).",
                starter: "",
                check: { type: "stdout_equals", value: "True" },
                hint: "print(\"upper\" in dir(str))"
              }}
            ]
          },
          {
            id: "c4u3l5", title: "Capstone Project Brief", xp: 20,
            content: [
              { type: "p", text: "🎓 You've covered variables, control flow, functions, data structures, error handling, OOP, functional programming, testing, and tooling. That's the full toolkit of a professional Python developer." },
              { type: "callout", style: "tip", text: "This unit's Test is your capstone — a multi-part program that pulls together everything from this course. Take your time; it's graded by AI with detailed feedback, and you can resubmit as many times as you like." },
              { type: "exercise", exercise: {
                id: "c4u3l5-ex1",
                instructions: "Warm-up for the capstone: write a function `summarize(items)` that returns a dict with keys `\"count\"` (number of items) and `\"total\"` (sum of items). Print `summarize([1,2,3,4])['total']` (should print `10`).",
                starter: "def summarize(items):\n    pass\n\n",
                check: { type: "stdout_equals", value: "10" },
                hint: "return {\"count\": len(items), \"total\": sum(items)}"
              }}
            ]
          }
        ],
        quiz: {
          id: "c4u3-quiz", title: "Capstone Readiness Quiz",
          questions: [
            { question: "What does `if __name__ == \"__main__\":` do?", options: ["Deletes the file", "Only runs that code when the file is executed directly, not when imported", "Is required in every Python file", "Creates a new class"], correctIndex: 1, explanation: "It distinguishes 'run directly' from 'imported as a module'." },
            { question: "What is `argparse` used for?", options: ["Parsing JSON", "Parsing command-line arguments for CLI tools", "Sorting lists", "Handling exceptions"], correctIndex: 1, explanation: "argparse is the standard library tool for building command-line interfaces." },
            { question: "Why use a virtual environment per project?", options: ["It makes code run faster", "It isolates each project's dependencies to avoid version conflicts", "It's required by Python syntax", "It automatically fixes bugs"], correctIndex: 1, explanation: "Virtual environments prevent dependency conflicts between projects." },
            { question: "What does `pip freeze > requirements.txt` do?", options: ["Deletes all packages", "Records exact installed package versions to a file for reproducibility", "Runs the tests", "Freezes the program (stops it)"], correctIndex: 1, explanation: "It snapshots installed package versions into a shareable file." },
            { question: "When reading a Python traceback, where's the most specific error info usually found?", options: ["The first line", "The last line", "It's random", "In the comments"], correctIndex: 1, explanation: "The bottom line of a traceback names the actual exception and message." },
            { question: "`help(str.strip)` and `dir(some_object)` are useful for:", options: ["Deleting objects", "Exploring what a function/object does or supports, without leaving Python", "Installing packages", "Creating virtual environments"], correctIndex: 1, explanation: "They're built-in introspection tools for exploring APIs quickly." }
          ]
        },
        test: {
          id: "c4u3-test", title: "Final Capstone — Contact Book Manager",
          instructions: "Build a small 'contact book' program that demonstrates everything from this course. Requirements: (1) A `Contact` class storing name, email, and phone. (2) A function `add_contact(contacts, contact)` that appends to a list, with error handling if `contact` is not a `Contact` instance (raise/catch TypeError). (3) A function `find_contact(contacts, name)` that returns the matching Contact or None, using a loop or comprehension. (4) Create at least 3 contacts, add them, then look one up and print a formatted summary using an f-string and the class's `__str__` method. Aim for clean, working code — this is your proof-of-skill.",
          starter: "class Contact:\n    def __init__(self, name, email, phone):\n        self.name = name\n        self.email = email\n        self.phone = phone\n\n    def __str__(self):\n        return f\"{self.name} <{self.email}> {self.phone}\"\n\n\ndef add_contact(contacts, contact):\n    pass\n\n\ndef find_contact(contacts, name):\n    pass\n\n\ncontacts = []\n# create at least 3 Contact objects, add them, then find and print one\n",
          rubric: [
            "Contact class stores name, email, phone and has a working __str__",
            "add_contact correctly appends valid Contact objects to the list, and handles invalid input gracefully",
            "find_contact correctly searches by name and returns None (or similar) when not found",
            "At least 3 contacts are created and added",
            "A lookup is performed and the result is printed using the class's string representation",
            "Overall code quality is clean and demonstrates understanding of functions, classes, and error handling together",
            "Code runs without errors"
          ]
        }
      }
    ]
  }
];

/* ---------------- Derived lookup helpers ---------------- */
function flattenUnits() {
  const out = [];
  PY_COURSES.forEach((course) => {
    course.units.forEach((unit, idx) => {
      out.push({ course, unit, unitIndex: idx });
    });
  });
  return out;
}

function findUnit(unitId) {
  for (const course of PY_COURSES) {
    for (const unit of course.units) {
      if (unit.id === unitId) return { course, unit };
    }
  }
  return null;
}

function findLesson(lessonId) {
  for (const course of PY_COURSES) {
    for (const unit of course.units) {
      for (const lesson of unit.lessons) {
        if (lesson.id === lessonId) return { course, unit, lesson };
      }
    }
  }
  return null;
}

function totalLessonCount() {
  return flattenUnits().reduce((sum, { unit }) => sum + unit.lessons.length, 0);
}

function findQuiz(quizId) {
  for (const course of PY_COURSES) {
    for (const unit of course.units) {
      if (unit.quiz.id === quizId) return { course, unit, quiz: unit.quiz };
    }
  }
  return null;
}

function findTest(testId) {
  for (const course of PY_COURSES) {
    for (const unit of course.units) {
      if (unit.test.id === testId) return { course, unit, test: unit.test };
    }
  }
  return null;
}

/** Ordered flat list of every node in the whole curriculum: lessons, quiz, test per unit. */
function flattenNodes() {
  const out = [];
  PY_COURSES.forEach((course) => {
    course.units.forEach((unit) => {
      unit.lessons.forEach((lesson) => out.push({ type: "lesson", id: lesson.id, course, unit, data: lesson }));
      out.push({ type: "quiz", id: unit.quiz.id, course, unit, data: unit.quiz });
      out.push({ type: "test", id: unit.test.id, course, unit, data: unit.test });
    });
  });
  return out;
}

function isNodeComplete(node) {
  if (node.type === "lesson") return Store.isLessonComplete(node.id);
  if (node.type === "quiz") return Store.isQuizComplete(node.id);
  if (node.type === "test") return Store.isTestComplete(node.id);
  return false;
}

/** A node is unlocked if it's the very first node overall, or the previous node is complete. */
function isNodeUnlocked(node) {
  const nodes = flattenNodes();
  const idx = nodes.findIndex((n) => n.id === node.id && n.type === node.type);
  if (idx <= 0) return true;
  return isNodeComplete(nodes[idx - 1]);
}
