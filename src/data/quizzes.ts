// ============================================================
// CyberPath AI — Quiz Data
// ============================================================

import type { Quiz } from '../types';

export const quizzes: Quiz[] = [
  {
    id: 'quiz-networking',
    moduleId: 'networking',
    title: 'Networking Fundamentals Quiz',
    passingScore: 70,
    timeLimit: 15,
    questions: [
      { id: 'nq1', question: 'Which layer of the OSI model is responsible for routing?', options: ['Layer 1 - Physical', 'Layer 2 - Data Link', 'Layer 3 - Network', 'Layer 4 - Transport'], correctAnswer: 2, explanation: 'Layer 3 (Network) handles logical addressing and routing through devices like routers.', difficulty: 'beginner' },
      { id: 'nq2', question: 'What port does HTTPS use by default?', options: ['80', '443', '8080', '22'], correctAnswer: 1, explanation: 'HTTPS uses port 443 for encrypted web traffic, while HTTP uses port 80.', difficulty: 'beginner' },
      { id: 'nq3', question: 'What does DNS stand for?', options: ['Dynamic Network Service', 'Domain Name System', 'Data Network Standard', 'Distributed Naming Service'], correctAnswer: 1, explanation: 'DNS (Domain Name System) translates domain names to IP addresses.', difficulty: 'beginner' },
      { id: 'nq4', question: 'Which protocol is connection-oriented?', options: ['UDP', 'TCP', 'ICMP', 'ARP'], correctAnswer: 1, explanation: 'TCP (Transmission Control Protocol) establishes a connection with a 3-way handshake before data transfer.', difficulty: 'beginner' },
      { id: 'nq5', question: 'What is the subnet mask for a /24 network?', options: ['255.255.0.0', '255.255.255.0', '255.255.255.128', '255.0.0.0'], correctAnswer: 1, explanation: 'A /24 network has 24 bits for the network portion, giving 255.255.255.0.', difficulty: 'intermediate' },
      { id: 'nq6', question: 'Which device operates at Layer 2 of the OSI model?', options: ['Router', 'Switch', 'Firewall', 'Hub'], correctAnswer: 1, explanation: 'Switches operate at Layer 2 (Data Link) using MAC addresses for forwarding.', difficulty: 'beginner' },
      { id: 'nq7', question: 'What does ARP resolve?', options: ['Domain names to IPs', 'IP addresses to MAC addresses', 'Hostnames to IPs', 'Ports to services'], correctAnswer: 1, explanation: 'ARP (Address Resolution Protocol) maps IP addresses to MAC addresses on a local network.', difficulty: 'intermediate' },
      { id: 'nq8', question: 'Which TCP flag initiates a connection?', options: ['ACK', 'FIN', 'SYN', 'RST'], correctAnswer: 2, explanation: 'SYN (Synchronize) is the first flag sent in the TCP 3-way handshake to initiate a connection.', difficulty: 'intermediate' },
    ],
  },
  {
    id: 'quiz-linux',
    moduleId: 'linux',
    title: 'Linux Fundamentals Quiz',
    passingScore: 70,
    timeLimit: 12,
    questions: [
      { id: 'lq1', question: 'Which command lists all files including hidden ones?', options: ['ls', 'ls -l', 'ls -a', 'dir'], correctAnswer: 2, explanation: 'ls -a shows all files including those starting with a dot (hidden files).', difficulty: 'beginner' },
      { id: 'lq2', question: 'What permission does chmod 755 give?', options: ['rwxr-xr-x', 'rwxrwxrwx', 'rw-r--r--', 'rwx------'], correctAnswer: 0, explanation: '755 = rwx (owner: 7) r-x (group: 5) r-x (others: 5).', difficulty: 'intermediate' },
      { id: 'lq3', question: 'Which file contains user account information?', options: ['/etc/shadow', '/etc/passwd', '/etc/hosts', '/etc/users'], correctAnswer: 1, explanation: '/etc/passwd contains user account information including username, UID, GID, and shell.', difficulty: 'beginner' },
      { id: 'lq4', question: 'What command finds files by name?', options: ['grep', 'locate', 'find', 'search'], correctAnswer: 2, explanation: 'The find command searches for files in a directory hierarchy based on various criteria.', difficulty: 'beginner' },
      { id: 'lq5', question: 'Which command displays active network connections?', options: ['ifconfig', 'netstat', 'ping', 'traceroute'], correctAnswer: 1, explanation: 'netstat (or ss) shows active network connections, routing tables, and listening ports.', difficulty: 'intermediate' },
      { id: 'lq6', question: 'What does the | symbol do in Linux?', options: ['Redirects output to a file', 'Pipes output to another command', 'Runs commands in background', 'Compares two files'], correctAnswer: 1, explanation: 'The pipe (|) sends the output of one command as input to another command.', difficulty: 'beginner' },
    ],
  },
  {
    id: 'quiz-websec',
    moduleId: 'web-security',
    title: 'Web Security Quiz',
    passingScore: 70,
    timeLimit: 15,
    questions: [
      { id: 'wq1', question: 'What is the #1 risk in the OWASP Top 10 (2021)?', options: ['SQL Injection', 'Broken Access Control', 'XSS', 'CSRF'], correctAnswer: 1, explanation: 'Broken Access Control moved to #1 in the OWASP Top 10 2021 edition.', difficulty: 'beginner' },
      { id: 'wq2', question: 'Which type of XSS is stored in the database?', options: ['Reflected XSS', 'Stored XSS', 'DOM-based XSS', 'Blind XSS'], correctAnswer: 1, explanation: 'Stored (Persistent) XSS saves the malicious script in the database, affecting all users who view it.', difficulty: 'intermediate' },
      { id: 'wq3', question: 'What prevents SQL Injection?', options: ['Input validation only', 'Parameterized queries', 'Client-side validation', 'URL encoding'], correctAnswer: 1, explanation: 'Parameterized queries (prepared statements) separate SQL code from data, preventing injection.', difficulty: 'beginner' },
      { id: 'wq4', question: 'What tool is the industry standard for web app testing?', options: ['Nmap', 'Wireshark', 'Burp Suite', 'Metasploit'], correctAnswer: 2, explanation: 'Burp Suite is the industry-standard tool for web application security testing.', difficulty: 'beginner' },
      { id: 'wq5', question: 'What does CSP stand for?', options: ['Cross-Site Protection', 'Content Security Policy', 'Client-Side Protection', 'Cookie Security Protocol'], correctAnswer: 1, explanation: 'Content Security Policy (CSP) is an HTTP header that helps prevent XSS and data injection attacks.', difficulty: 'intermediate' },
      { id: 'wq6', question: 'Which HTTP method is idempotent?', options: ['POST', 'GET', 'PATCH', 'None of the above'], correctAnswer: 1, explanation: 'GET is idempotent — making the same request multiple times produces the same result.', difficulty: 'intermediate' },
    ],
  },
  {
    id: 'quiz-cloud',
    moduleId: 'cloud-security',
    title: 'Cloud Security Quiz',
    passingScore: 70,
    timeLimit: 12,
    questions: [
      { id: 'cq1', question: 'In the shared responsibility model, who is responsible for data encryption?', options: ['Cloud provider only', 'Customer only', 'Both', 'Neither'], correctAnswer: 1, explanation: 'The customer is responsible for data encryption in the shared responsibility model (data-level security).', difficulty: 'beginner' },
      { id: 'cq2', question: 'What AWS service logs API calls?', options: ['CloudWatch', 'CloudTrail', 'GuardDuty', 'Inspector'], correctAnswer: 1, explanation: 'AWS CloudTrail records AWS API calls for auditing and compliance.', difficulty: 'intermediate' },
      { id: 'cq3', question: 'What is IaaS?', options: ['Identity as a Service', 'Infrastructure as a Service', 'Integration as a Service', 'Intelligence as a Service'], correctAnswer: 1, explanation: 'IaaS (Infrastructure as a Service) provides virtualized computing resources over the internet.', difficulty: 'beginner' },
      { id: 'cq4', question: 'What is the principle of least privilege?', options: ['Give admin access to all users', 'Grant only the minimum permissions needed', 'Use the simplest password possible', 'Allow all network traffic by default'], correctAnswer: 1, explanation: 'Least privilege means users get only the permissions they need to perform their job.', difficulty: 'beginner' },
    ],
  },
  {
    id: 'quiz-soc',
    moduleId: 'soc-analyst',
    title: 'SOC Analyst Quiz',
    passingScore: 70,
    timeLimit: 15,
    questions: [
      { id: 'sq1', question: 'What does SIEM stand for?', options: ['Security Incident and Event Manager', 'Security Information and Event Management', 'System Integrated Event Monitoring', 'Secure Information Exchange Module'], correctAnswer: 1, explanation: 'SIEM = Security Information and Event Management — collects, analyzes, and correlates security data.', difficulty: 'beginner' },
      { id: 'sq2', question: 'A true positive alert means:', options: ['A real threat was correctly detected', 'A benign event was flagged as threat', 'A real threat was missed', 'A benign event was correctly ignored'], correctAnswer: 0, explanation: 'True positive = a real threat was correctly identified by the security system.', difficulty: 'beginner' },
      { id: 'sq3', question: 'Which framework maps adversary tactics and techniques?', options: ['NIST CSF', 'ISO 27001', 'MITRE ATT&CK', 'CIS Controls'], correctAnswer: 2, explanation: 'MITRE ATT&CK is a knowledge base that maps adversary tactics, techniques, and procedures (TTPs).', difficulty: 'beginner' },
      { id: 'sq4', question: 'What is the first step in incident response?', options: ['Containment', 'Preparation', 'Detection', 'Eradication'], correctAnswer: 1, explanation: 'According to NIST, Preparation is the first phase — having plans, tools, and teams ready.', difficulty: 'intermediate' },
      { id: 'sq5', question: 'What type of alert has the HIGHEST priority?', options: ['Low - Information', 'Medium - Warning', 'High - Error', 'Critical - Emergency'], correctAnswer: 3, explanation: 'Critical/Emergency alerts indicate active threats or breaches requiring immediate response.', difficulty: 'beginner' },
    ],
  },
  {
    id: 'quiz-grc',
    moduleId: 'grc',
    title: 'GRC & Compliance Quiz',
    passingScore: 70,
    timeLimit: 12,
    questions: [
      { id: 'gq1', question: 'What does the CIA triad stand for?', options: ['Central Intelligence Agency', 'Confidentiality, Integrity, Availability', 'Control, Identity, Access', 'Compliance, Investigation, Audit'], correctAnswer: 1, explanation: 'The CIA triad — Confidentiality, Integrity, Availability — is the foundation of information security.', difficulty: 'beginner' },
      { id: 'gq2', question: 'Which standard focuses on information security management systems?', options: ['PCI DSS', 'ISO 27001', 'SOC 2', 'HIPAA'], correctAnswer: 1, explanation: 'ISO 27001 is the international standard for Information Security Management Systems (ISMS).', difficulty: 'beginner' },
      { id: 'gq3', question: 'What does GDPR protect?', options: ['Financial data', 'Health records', 'Personal data of EU residents', 'Government secrets'], correctAnswer: 2, explanation: 'GDPR (General Data Protection Regulation) protects personal data of European Union residents.', difficulty: 'beginner' },
      { id: 'gq4', question: 'How many functions are in the NIST Cybersecurity Framework?', options: ['3', '4', '5', '6'], correctAnswer: 2, explanation: 'NIST CSF has 5 functions: Identify, Protect, Detect, Respond, Recover.', difficulty: 'intermediate' },
    ],
  },
  {
    id: 'quiz-python-programming',
    moduleId: 'python-programming',
    title: 'Python Programming Quiz',
    passingScore: 70,
    timeLimit: 12,
    questions: [
      { id: 'pqp1', question: 'What is the default return value of a function that does not explicitly return a value in Python?', options: ['None', 'False', '0', 'Null'], correctAnswer: 0, explanation: 'In Python, functions return None by default if no return statement is specified.', difficulty: 'beginner' },
      { id: 'pqp2', question: 'Which keyword is used to handle exceptions in Python?', options: ['catch', 'except', 'handle', 'error'], correctAnswer: 1, explanation: 'Python uses the try/except block to handle exceptions.', difficulty: 'beginner' },
      { id: 'pqp3', question: 'Which of the following is an immutable sequence type in Python?', options: ['list', 'dict', 'tuple', 'set'], correctAnswer: 2, explanation: 'Tuples are immutable sequence types in Python; once created, their elements cannot be changed.', difficulty: 'intermediate' }
    ]
  },
  {
    id: 'quiz-java-programming',
    moduleId: 'java-programming',
    title: 'Java Programming Quiz',
    passingScore: 70,
    timeLimit: 12,
    questions: [
      { id: 'jqp1', question: 'Which component is responsible for running Java bytecode?', options: ['JDK', 'JRE', 'JVM', 'Javac'], correctAnswer: 2, explanation: 'The JVM (Java Virtual Machine) executes the compiled Java bytecode.', difficulty: 'beginner' },
      { id: 'jqp2', question: 'Which of these is NOT a pillar of Object-Oriented Programming?', options: ['Encapsulation', 'Compilation', 'Inheritance', 'Polymorphism'], correctAnswer: 1, explanation: 'Compilation is a process, not a core OOP pillar (which are Encapsulation, Inheritance, Polymorphism, Abstraction).', difficulty: 'beginner' },
      { id: 'jqp3', question: 'Which keyword prevents a class from being inherited in Java?', options: ['static', 'abstract', 'private', 'final'], correctAnswer: 3, explanation: 'A class declared as final cannot be subclassed (inherited).', difficulty: 'intermediate' }
    ]
  },
  {
    id: 'quiz-cpp-programming',
    moduleId: 'cpp-programming',
    title: 'C/C++ Programming Quiz',
    passingScore: 70,
    timeLimit: 15,
    questions: [
      { id: 'cqp1', question: 'What operator is used to get the memory address of a variable in C/C++', options: ['*', '&', '->', '.'], correctAnswer: 1, explanation: 'The address-of operator (&) returns the memory address of a variable.', difficulty: 'beginner' },
      { id: 'cqp2', question: 'Which function is used for dynamic memory allocation in C?', options: ['new', 'malloc', 'alloc', 'create'], correctAnswer: 1, explanation: 'malloc is used in C to dynamically allocate memory on the heap.', difficulty: 'beginner' },
      { id: 'cqp3', question: 'What is a Use-After-Free (UAF) vulnerability?', options: ['Using memory before it is initialized', 'Referencing memory after it has been deallocated', 'Writing more data than a buffer can hold', 'Declaring a pointer without a type'], correctAnswer: 1, explanation: 'Use-After-Free occurs when a program continues to use a pointer after the memory it references has been freed.', difficulty: 'advanced' }
    ]
  },
  {
    id: 'quiz-go-programming',
    moduleId: 'go-programming',
    title: 'Go Programming Quiz',
    passingScore: 70,
    timeLimit: 12,
    questions: [
      { id: 'gqp1', question: 'How are lightweight concurrent threads spawned in Go?', options: ['threads', 'routines', 'go keyword', 'async'], correctAnswer: 2, explanation: 'Spawning a concurrent function in Go is done by putting the keyword "go" before the function call (creating a Goroutine).', difficulty: 'beginner' },
      { id: 'gqp2', question: 'What keyword is used to defer execution of a function until the surrounding function returns?', options: ['wait', 'defer', 'delay', 'hold'], correctAnswer: 1, explanation: 'The defer keyword delays the execution of a function call until the surrounding function exits.', difficulty: 'intermediate' },
      { id: 'gqp3', question: 'What structure is used to securely pass data between Goroutines?', options: ['Array', 'Channel', 'Map', 'Pointer'], correctAnswer: 1, explanation: 'Channels are the pipe connections used to send and receive data between concurrent Goroutines.', difficulty: 'intermediate' }
    ]
  },
  {
    id: 'quiz-rust-programming',
    moduleId: 'rust-programming',
    title: 'Rust Programming Quiz',
    passingScore: 70,
    timeLimit: 15,
    questions: [
      { id: 'rqp1', question: 'What model does Rust use to manage memory safety without a garbage collector?', options: ['Reference Counting', 'Ownership & Borrowing', 'Automatic Garbage Collection', 'Manual Pointer Arithmetic'], correctAnswer: 1, explanation: 'Rust uses the Ownership and Borrowing system checked by the compiler to guarantee memory safety without a runtime GC.', difficulty: 'beginner' },
      { id: 'rqp2', question: 'Which keyword makes a variable mutable in Rust?', options: ['mutable', 'mut', 'let', 'var'], correctAnswer: 1, explanation: 'By default variables are immutable in Rust; the mut keyword makes them mutable.', difficulty: 'beginner' },
      { id: 'rqp3', question: 'Which standard enum is used to handle values that may or may not be present?', options: ['Result', 'Option', 'Either', 'Maybe'], correctAnswer: 1, explanation: 'The Option<T> enum (with Some and None) is used to represent values that may be present or absent.', difficulty: 'intermediate' }
    ]
  }
];
