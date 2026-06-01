const fs = require('fs');
const path = require('path');

const modulesFilePath = path.join(__dirname, 'src', 'data', 'modules.ts');
let content = fs.readFileSync(modulesFilePath, 'utf8');

// 1. Add extra resources to existing modules
const netTarget = `      { id: 'net-r8', title: 'CCNA Study Guide — Free', url: 'https://www.computernetworkingnotes.com/ccna-study-guide/', type: 'documentation', source: 'NetworkingNotes', description: 'Free CCNA study materials', free: true, rating: 4.5 },
    ],`;
const netReplacement = `      { id: 'net-r8', title: 'CCNA Study Guide — Free', url: 'https://www.computernetworkingnotes.com/ccna-study-guide/', type: 'documentation', source: 'NetworkingNotes', description: 'Free CCNA study materials', free: true, rating: 4.5 },
      { id: 'net-r9', title: 'NIST Guide to Enterprise Telework/VPN Security', url: 'https://csrc.nist.gov/publications/detail/sp/800-46/rev-2/final', type: 'documentation', source: 'NIST', description: 'Guidelines for securing VPNs and remote access.', free: true, rating: 4.6 },
      { id: 'net-r10', title: 'Introduction to Wireshark', url: 'https://tryhackme.com/room/wireshark101', type: 'lab', source: 'TryHackMe', description: 'Hands-on Wireshark packet capture lab.', free: true, rating: 4.8 },
    ],`;

const linTarget = `      { id: 'lin-r8', title: 'The Linux Command Line (Book)', url: 'https://linuxcommand.org/tlcl.php', type: 'documentation', source: 'LinuxCommand.org', description: 'Free book on mastering the Linux command line', free: true, rating: 4.8 },
    ],`;
const linReplacement = `      { id: 'lin-r8', title: 'The Linux Command Line (Book)', url: 'https://linuxcommand.org/tlcl.php', type: 'documentation', source: 'LinuxCommand.org', description: 'Free book on mastering the Linux command line', free: true, rating: 4.8 },
      { id: 'lin-r9', title: 'Linux Command Library', url: 'https://linuxcommandlibrary.com/', type: 'tool', source: 'CommandLibrary', description: 'Comprehensive database of Linux commands with examples.', free: true, rating: 4.7 },
      { id: 'lin-r10', title: 'Sysmon for Linux Log Analysis', url: 'https://tryhackme.com/room/sysmonforlinux', type: 'lab', source: 'TryHackMe', description: 'Hands-on lab for monitoring Linux processes and events.', free: true, rating: 4.8 },
    ],`;

const pyTarget = `      { id: 'py-r6', title: 'PicoCTF Python Challenges', url: 'https://picoctf.org/', type: 'ctf', source: 'CMU', description: 'CTF challenges requiring Python scripting', free: true, rating: 4.8 },
    ],`;
const pyReplacement = `      { id: 'py-r6', title: 'PicoCTF Python Challenges', url: 'https://picoctf.org/', type: 'ctf', source: 'CMU', description: 'CTF challenges requiring Python scripting', free: true, rating: 4.8 },
      { id: 'py-r7', title: 'Black Hat Python (GitHub Resources)', url: 'https://github.com/EgeBalci/Black-Hat-Python-Book-Code', type: 'github', source: 'GitHub', description: 'Python scripts for offensive security and pentesting.', free: true, rating: 4.7 },
      { id: 'py-r8', title: 'Python Cryptography Docs', url: 'https://cryptography.io/en/latest/', type: 'documentation', source: 'Cryptography.io', description: 'Official documentation for Python cryptography library.', free: true, rating: 4.8 },
    ],`;

const webTarget = `      { id: 'web-r8', title: 'PayloadsAllTheThings', url: 'https://github.com/swisskyrepo/PayloadsAllTheThings', type: 'github', source: 'GitHub', description: 'Comprehensive payload cheatsheets for web testing', free: true, rating: 5.0 },
    ],`;
const webReplacement = `      { id: 'web-r8', title: 'PayloadsAllTheThings', url: 'https://github.com/swisskyrepo/PayloadsAllTheThings', type: 'github', source: 'GitHub', description: 'Comprehensive payload cheatsheets for web testing', free: true, rating: 5.0 },
      { id: 'web-r9', title: 'OWASP Top 10 API Security Risks', url: 'https://owasp.org/www-project-api-security/', type: 'documentation', source: 'OWASP', description: 'The most critical security risks for web APIs.', free: true, rating: 4.8 },
      { id: 'web-r10', title: 'OWASP Cheat Sheet Series', url: 'https://cheatsheetseries.owasp.org/', type: 'documentation', source: 'OWASP', description: 'Practical security guidelines for developers.', free: true, rating: 4.9 },
    ],`;

content = content.replace(netTarget, netReplacement);
content = content.replace(linTarget, linReplacement);
content = content.replace(pyTarget, pyReplacement);
content = content.replace(webTarget, webReplacement);

// 2. Define the new programming modules to append at the end of the array
const newProgrammingModules = `,
  {
    id: 'python-programming',
    title: 'Python Programming',
    slug: 'python-programming',
    description: 'Learn the fundamentals of Python programming including syntax, OOP, files, libraries, and secure scripting.',
    icon: 'Code',
    category: 'programming',
    difficulty: 'beginner',
    estimatedHours: 40,
    color: '#3776AB',
    tags: ['Python', 'Variables', 'OOP', 'File I/O', 'Libraries', 'Secure Scripting'],
    prerequisites: [],
    lessons: [
      { id: 'pyprog-1', moduleId: 'python-programming', title: 'Python Basics & Variables', description: 'Syntax, variables, types, operations', content: 'Python is a high-level interpreted programming language. Learn variable assignment, data types (integers, strings, booleans, floats), basic arithmetic, and string formatting. Learn to use the interactive REPL.', duration: 30, order: 1 },
      { id: 'pyprog-2', moduleId: 'python-programming', title: 'Control Flow & Loops', description: 'if/else, for loops, while loops', content: 'Control the flow of your program. Learn conditional statements (if, elif, else), logical operators (and, or, not), and loops (for, while) to iterate over collections or repeat tasks.', duration: 35, order: 2 },
      { id: 'pyprog-3', moduleId: 'python-programming', title: 'Functions & Modules', description: 'Defining functions and importing modules', content: 'Functions are reusable blocks of code. Learn function definitions, parameters, return values, scopes, and how to import built-in modules like math, sys, and os.', duration: 40, order: 3 },
      { id: 'pyprog-4', moduleId: 'python-programming', title: 'Data Structures', description: 'Lists, Tuples, Dictionaries, Sets', content: 'Python has powerful built-in data structures. Lists are ordered, mutable sequences. Tuples are immutable. Dictionaries store key-value pairs. Sets are collections of unique elements. Learn common operations on these collections.', duration: 45, order: 4 },
      { id: 'pyprog-5', moduleId: 'python-programming', title: 'File I/O & Exception Handling', description: 'Read/write files and handle errors safely', content: 'Learn to read and write files using the \`with\` statement for automatic resource management. Handle errors gracefully using try/except blocks to prevent crashes and resource leaks.', duration: 40, order: 5 },
      { id: 'pyprog-6', moduleId: 'python-programming', title: 'Object-Oriented Programming', description: 'Classes, objects, inheritance, methods', content: 'Object-Oriented Programming (OOP) is a paradigm based on "objects". Learn to define classes, initialize attributes with __init__, implement methods, inherit properties, and understand encapsulation.', duration: 50, order: 6 },
      { id: 'pyprog-7', moduleId: 'python-programming', title: 'Standard & Third-Party Libraries', description: 'Using requests, sys, os, subprocess', content: 'Learn standard libraries (os, sys, subprocess) for system interaction. Use pip to install third-party packages like requests for HTTP interaction, and lxml/beautifulsoup for HTML scraping.', duration: 45, order: 7 },
      { id: 'pyprog-8', moduleId: 'python-programming', title: 'Secure Coding in Python', description: 'Avoiding command injection and path traversal', content: 'Avoid common Python vulnerabilities. Never use shell=True in subprocess.run() with unsanitized user inputs to prevent command injection. Use secure file paths (pathlib) to prevent path traversal.', duration: 45, order: 8 }
    ],
    resources: [
      { id: 'pyprog-r1', title: 'Python for Everybody (PY4E)', url: 'https://www.py4e.com/', type: 'course', source: 'Dr. Charles Severance', description: 'The absolute best introduction to programming using Python.', free: true, rating: 4.9 },
      { id: 'pyprog-r2', title: 'W3Schools Python Tutorial', url: 'https://www.w3schools.com/python/', type: 'documentation', source: 'W3Schools', description: 'Interactive Python tutorials and references.', free: true, rating: 4.6 },
      { id: 'pyprog-r3', title: 'Python.org Official Tutorial', url: 'https://docs.python.org/3/tutorial/', type: 'documentation', source: 'Python Software Foundation', description: 'Official tutorial and documentation for Python 3.', free: true, rating: 4.8 },
      { id: 'pyprog-r4', title: 'Learn Python in 1 Hour', url: 'https://www.youtube.com/watch?v=kqtD5dpn9C8', type: 'video', source: 'Programming with Mosh', description: 'Quick crash course covering Python essentials.', free: true, rating: 4.7 }
    ],
    quizId: 'quiz-python-programming'
  },
  {
    id: 'java-programming',
    title: 'Java Programming',
    slug: 'java-programming',
    description: 'Learn Core Java programming, object-oriented principles, exception handling, collections, and secure coding guidelines.',
    icon: 'Code',
    category: 'programming',
    difficulty: 'beginner',
    estimatedHours: 50,
    color: '#007396',
    tags: ['Java', 'OOP', 'JVM', 'Collections', 'Exception Handling', 'Secure Java'],
    prerequisites: [],
    lessons: [
      { id: 'javaprog-1', moduleId: 'java-programming', title: 'Java Basics & JVM', description: 'Java environment setup, compilation, and variables', content: 'Java is a class-based, object-oriented language. Code runs inside the JVM (Java Virtual Machine) compiling to bytecode. Learn Java class structure, main method, variables, and primitive types.', duration: 35, order: 1 },
      { id: 'javaprog-2', moduleId: 'java-programming', title: 'Control Structures & Loops', description: 'if/else, switch, for/while loops', content: 'Learn control flow in Java. Learn comparison operators, conditional blocks, switch statements, and loop structures (for, while, do-while) to perform repetitive tasks.', duration: 35, order: 2 },
      { id: 'javaprog-3', moduleId: 'java-programming', title: 'OOP in Java', description: 'Classes, Objects, Inheritance, Polymorphism', content: 'Understand classes, object instantiation, inheritance (extends), polymorphism (method overloading and overriding), and encapsulation (getters/setters). Learn access modifiers (public, private, protected, default).', duration: 55, order: 3 },
      { id: 'javaprog-4', moduleId: 'java-programming', title: 'Java Collections Framework', description: 'List, Set, Map, and ArrayLists', content: 'Explore the Collections Framework. Learn to use dynamic arrays (ArrayList), linked lists (LinkedList), sets (HashSet), and key-value mapping (HashMap) to manage groups of objects.', duration: 45, order: 4 },
      { id: 'javaprog-5', moduleId: 'java-programming', title: 'Exception Handling', description: 'try-catch-finally, checked vs unchecked exceptions', content: 'Exception handling keeps Java applications robust. Learn try-catch blocks, the finally keyword, throwing exceptions, custom exceptions, and the difference between checked (compile-time) and unchecked (runtime) exceptions.', duration: 40, order: 5 },
      { id: 'javaprog-6', moduleId: 'java-programming', title: 'Java File I/O & Streams', description: 'Reading/writing files and stream API', content: 'Learn to perform input/output operations in Java using FileReader, FileWriter, and Buffered streams. Understand Java 8 Stream API for declarative data processing.', duration: 45, order: 6 },
      { id: 'javaprog-7', moduleId: 'java-programming', title: 'Secure Java Programming', description: 'Avoiding deserialization flaws and injection', content: 'Java apps are prone to critical vulnerabilities like unsafe deserialization (e.g. Log4Shell / CVE-2021-44228). Learn to write safe input validation, avoid dynamic class loading with untrusted inputs, and protect against SQL injection using prepared statements (PreparedStatement).', duration: 50, order: 7 }
    ],
    resources: [
      { id: 'java-r1', title: 'Java Programming for Beginners', url: 'https://www.youtube.com/watch?v=A74TOX803D0', type: 'video', source: 'freeCodeCamp', description: 'Full core Java course by freeCodeCamp.', free: true, rating: 4.8 },
      { id: 'java-r2', title: 'Java Tpoint Tutorial', url: 'https://www.javatpoint.com/java-tutorial', type: 'documentation', source: 'JavaTpoint', description: 'Comprehensive guide covering Core Java and advanced concepts.', free: true, rating: 4.5 },
      { id: 'java-r3', title: 'Oracle Java Documentation', url: 'https://docs.oracle.com/en/java/', type: 'documentation', source: 'Oracle', description: 'Official Java documentation, specifications, and references.', free: true, rating: 4.7 }
    ],
    quizId: 'quiz-java-programming'
  },
  {
    id: 'cpp-programming',
    title: 'C/C++ Programming',
    slug: 'cpp-programming',
    description: 'Learn C and C++ programming focusing on memory management, pointers, structures, low-level compilation, and memory safety.',
    icon: 'Code',
    category: 'programming',
    difficulty: 'intermediate',
    estimatedHours: 55,
    color: '#00599C',
    tags: ['C', 'C++', 'Pointers', 'Memory Allocation', 'Buffer Overflow', 'Low-level'],
    prerequisites: [],
    lessons: [
      { id: 'cppprog-1', moduleId: 'cpp-programming', title: 'C Basics & Compilation', description: 'Syntax, variables, compilers (GCC/Clang)', content: 'C is a compiled, procedural systems language. Learn C file structure, compilation phases (preprocessing, compilation, assembly, linking), basic data types, and using GCC/Clang compilers.', duration: 35, order: 1 },
      { id: 'cppprog-2', moduleId: 'cpp-programming', title: 'Pointers & Address Arithmetic', description: 'Memory addresses, pointers, and arrays', content: 'Pointers store memory addresses. Learn reference (&) and dereference (*) operators, pointer declarations, null pointers, and how arrays decay to pointers. This is crucial for understanding how computers store data.', duration: 50, order: 2 },
      { id: 'cppprog-3', moduleId: 'cpp-programming', title: 'Dynamic Memory Allocation', description: 'malloc, calloc, realloc, free, and C++ new/delete', content: 'Understand stack vs heap memory. Stack is automated; heap is manual. Learn dynamic allocation using malloc/free in C, and new/delete in C++. Learn to prevent memory leaks by freeing allocated memory.', duration: 45, order: 3 },
      { id: 'cppprog-4', moduleId: 'cpp-programming', title: 'Structures & Classes', description: 'C structs and C++ classes', content: 'Learn to define custom data types using struct in C. Transition to C++ classes, including constructors, destructors, class access modifiers, and basic OOP principles in C++.', duration: 40, order: 4 },
      { id: 'cppprog-5', moduleId: 'cpp-programming', title: 'Memory Corruption Vulnerabilities', description: 'Buffer overflows, stack smashing, use-after-free', content: 'Low-level languages lack memory safety. Learn how buffer overflows occur when writing data past a buffer boundary. Understand stack smashing and how Use-After-Free (UAF) occurs when referencing memory after it has been freed.', duration: 55, order: 5 },
      { id: 'cppprog-6', moduleId: 'cpp-programming', title: 'Secure Memory Functions', description: 'Replacing unsafe functions (strcpy, strcat, gets)', content: 'Learn to write secure C/C++ code. Replace unsafe functions like strcpy, strcat, and gets with secure alternatives such as strncpy, strncat, and fgets. Understand compiler protections like stack canaries, ASLR, and DEP/NX.', duration: 45, order: 6 }
    ],
    resources: [
      { id: 'cpp-r1', title: 'C Programming Full Course', url: 'https://www.youtube.com/watch?v=KJgsSFOSQv0', type: 'video', source: 'freeCodeCamp', description: 'C programming tutorial for beginners.', free: true, rating: 4.8 },
      { id: 'cpp-r2', title: 'C++ Programming Course', url: 'https://www.youtube.com/watch?v=vLnPwxZdW4Y', type: 'video', source: 'freeCodeCamp', description: 'Comprehensive C++ tutorial.', free: true, rating: 4.8 },
      { id: 'cpp-r3', title: 'Learn C++ Interactive', url: 'https://www.learncpp.com/', type: 'documentation', source: 'LearnCpp', description: 'The absolute best free, interactive C++ learning resource online.', free: true, rating: 5.0 },
      { id: 'cpp-r4', title: 'SEI CERT C Coding Standard', url: 'https://wiki.sei.cmu.edu/confluence/display/c', type: 'documentation', source: 'CMU / SEI', description: 'Secure coding guidelines for C from Carnegie Mellon University.', free: true, rating: 4.9 }
    ],
    quizId: 'quiz-cpp-programming'
  },
  {
    id: 'go-programming',
    title: 'Go Programming',
    slug: 'go-programming',
    description: 'Learn Go (Golang) syntax, concurrency with goroutines and channels, package management, and building high-performance security tooling.',
    icon: 'Code',
    category: 'programming',
    difficulty: 'intermediate',
    estimatedHours: 45,
    color: '#00ADD8',
    tags: ['Go', 'Golang', 'Concurrency', 'Goroutines', 'Channels', 'Security Tools'],
    prerequisites: [],
    lessons: [
      { id: 'goprog-1', moduleId: 'go-programming', title: 'Go Basics & Environment', description: 'Go syntax, variables, compile process', content: 'Go is a statically typed, compiled systems language developed at Google. Learn to setup Go, write basic main packages, manage variables, data types, and compile executables.', duration: 30, order: 1 },
      { id: 'goprog-2', moduleId: 'go-programming', title: 'Control Structures & Slices', description: 'If/else, switch, arrays, and slices', content: 'Learn control flow in Go. Understand arrays and Go\\\'s dynamic array wrapper called "slices". Slices are references to arrays and are highly efficient. Learn appending, copying, and slicing.', duration: 35, order: 2 },
      { id: 'goprog-3', moduleId: 'go-programming', title: 'Functions, Pointers & Structs', description: 'Multiple returns, pointers, struct definitions', content: 'Go supports multiple return values from functions, which is heavily used for error handling. Go has pointers but does not support pointer arithmetic. Learn to define structs and write methods with pointer/value receivers.', duration: 40, order: 3 },
      { id: 'goprog-4', moduleId: 'go-programming', title: 'Error Handling & Defer', description: 'Explicit errors, panic/recover, defer resource clean', content: 'Go does not use try/catch. It returns error values explicitly. Learn \`if err != nil\` pattern. Learn the \`defer\` keyword to schedule cleanup operations (like closing files or network sockets) before a function exits.', duration: 35, order: 4 },
      { id: 'goprog-5', moduleId: 'go-programming', title: 'Concurrency in Go', description: 'Goroutines, channels, and select', content: 'Go is famous for its concurrency model. Goroutines are lightweight threads managed by the Go runtime. Channels are pipes that connect concurrent goroutines, allowing safe data transfer. Learn channel synchronization and the \`select\` statement.', duration: 50, order: 5 },
      { id: 'goprog-6', moduleId: 'go-programming', title: 'Building Security Tools in Go', description: 'Build a concurrent port scanner and banner grabber', content: 'Go is ideal for security tooling. Apply Go\\\'s net package and concurrency to build a fast, concurrent TCP port scanner. Add banner grabbing capabilities by reading responses from opened ports.', duration: 55, order: 6 }
    ],
    resources: [
      { id: 'go-r1', title: 'A Tour of Go', url: 'https://go.dev/tour/', type: 'course', source: 'Go Dev Team', description: 'Interactive tour introducing Go fundamentals.', free: true, rating: 4.9 },
      { id: 'go-r2', title: 'Go by Example', url: 'https://gobyexample.com/', type: 'documentation', source: 'GoByExample', description: 'Hands-on introduction to Go using annotated program examples.', free: true, rating: 4.9 },
      { id: 'go-r3', title: 'Learn Go Programming - Full Course', url: 'https://www.youtube.com/watch?v=un6ZyFkqFKo', type: 'video', source: 'freeCodeCamp', description: 'Comprehensive Go programming language video course.', free: true, rating: 4.8 },
      { id: 'go-r4', title: 'Black Hat Go (Book Draft/Concepts)', url: 'https://github.com/blackhat-go/bhg', type: 'github', source: 'GitHub / No Starch Press', description: 'Go programming for hackers and pentesters.', free: true, rating: 4.8 }
    ],
    quizId: 'quiz-go-programming'
  },
  {
    id: 'rust-programming',
    title: 'Rust Programming',
    slug: 'rust-programming',
    description: 'Learn Rust programming focusing on safety, the ownership model, borrowing, lifetimes, pattern matching, and building secure systems.',
    icon: 'Code',
    category: 'programming',
    difficulty: 'advanced',
    estimatedHours: 60,
    color: '#CE412B',
    tags: ['Rust', 'Ownership', 'Borrowing', 'Lifetimes', 'Safety', 'Pattern Matching'],
    prerequisites: [],
    lessons: [
      { id: 'rustprog-1', moduleId: 'rust-programming', title: 'Rust Basics & Cargo', description: 'Rust syntax, immutability, Cargo build tool', content: 'Rust is a multi-paradigm systems programming language focused on safety, speed, and concurrency. Learn Rust basics, variable binding (default immutable, mutable with \`mut\`), and Cargo (package manager and build system).', duration: 35, order: 1 },
      { id: 'rustprog-2', moduleId: 'rust-programming', title: 'The Ownership Model', description: 'Stack vs heap, ownership rules, move semantics', content: 'Ownership is Rust\\\'s central feature that guarantees memory safety without a garbage collector. Rules: 1. Each value has an owner. 2. Only one owner at a time. 3. When owner goes out of scope, value is dropped. Learn how variables move or copy.', duration: 55, order: 2 },
      { id: 'rustprog-3', moduleId: 'rust-programming', title: 'References & Borrowing', description: 'Shared vs mutable references, reference rules', content: 'Instead of transferring ownership, you can "borrow" references. Learn rules of borrowing: you can have either one mutable reference OR any number of immutable references, but not both. This prevents data races at compile time.', duration: 50, order: 3 },
      { id: 'rustprog-4', moduleId: 'rust-programming', title: 'Lifetimes', description: 'Generic lifetimes, lifetime annotations', content: 'Rust\\\'s compiler uses a borrow checker to ensure all borrows are valid. Lifetimes ensure references don\\\'t outlive the data they point to. Learn simple lifetime rules and basic annotations.', duration: 45, order: 4 },
      { id: 'rustprog-5', moduleId: 'rust-programming', title: 'Enums & Pattern Matching', description: 'Enums, Option, Result, and match control flow', content: 'Rust enums are algebraic data types that can hold data. Learn the standard \`Option<T>\` (handles null safely) and \`Result<T, E>\` (handles errors safely) enums, and how to write powerful match statements.', duration: 40, order: 5 },
      { id: 'rustprog-6', moduleId: 'rust-programming', title: 'Writing Secure Systems in Rust', description: 'Safe vs Unsafe Rust, memory safety guarantees', content: 'Rust prevents common vulnerabilities like buffer overflows, null pointer dereferences, and data races at compile time. Learn the difference between Safe Rust and Unsafe Rust (raw pointers, dereferencing). Learn why major tech firms are rewrite codebases in Rust.', duration: 50, order: 6 }
    ],
    resources: [
      { id: 'rust-r1', title: 'The Rust Programming Language Book', url: 'https://doc.rust-lang.org/book/', type: 'documentation', source: 'Rust Foundation', description: 'The official book introducing Rust programming language.', free: true, rating: 5.0 },
      { id: 'rust-r2', title: 'Rust by Example', url: 'https://doc.rust-lang.org/rust-by-example/', type: 'documentation', source: 'Rust Foundation', description: 'A collection of runnable examples that illustrate various Rust concepts.', free: true, rating: 4.8 },
      { id: 'rust-r3', title: 'Rust Course for Beginners', url: 'https://www.youtube.com/watch?v=zF34dRivLOw', type: 'video', source: 'freeCodeCamp', description: 'Full course covering Rust fundamentals.', free: true, rating: 4.8 },
      { id: 'rust-r4', title: 'Rustlings Exercises', url: 'https://github.com/rust-lang/rustlings', type: 'github', source: 'Rustlings', description: 'Small exercises to get you used to reading and writing Rust code.', free: true, rating: 4.9 }
    ],
    quizId: 'quiz-rust-programming'
  }
];`;

// Append the new modules to the end of the modules list
const arrayEndPattern = `  },\n];`;
if (!content.includes(arrayEndPattern)) {
  console.error("Could not find the end pattern in modules.ts!");
  process.exit(1);
}

// Find the last index of the end pattern
const lastIndex = content.lastIndexOf(arrayEndPattern);
const updatedContent = content.substring(0, lastIndex + 4) + newProgrammingModules + content.substring(lastIndex + 4);

fs.writeFileSync(modulesFilePath, updatedContent, 'utf8');
console.log("modules.ts updated successfully with 5 programming modules and extra resources!");
