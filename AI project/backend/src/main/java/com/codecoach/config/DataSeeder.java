package com.codecoach.config;

import com.codecoach.entity.CodingProblem;
import com.codecoach.entity.InterviewQuestion;
import com.codecoach.repository.CodingProblemRepository;
import com.codecoach.repository.InterviewQuestionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataSeeder.class);

    private final InterviewQuestionRepository questionRepository;
    private final CodingProblemRepository problemRepository;

    public DataSeeder(InterviewQuestionRepository questionRepository,
                      CodingProblemRepository problemRepository) {
        this.questionRepository = questionRepository;
        this.problemRepository = problemRepository;
    }

    @Override
    public void run(String... args) {
        seedInterviewQuestions();
        seedCodingProblems();
    }

    private void seedInterviewQuestions() {
        if (questionRepository.count() > 0) {
            logger.info("Interview questions already seeded. Skipping.");
            return;
        }

        logger.info("Seeding comprehensive interview questions...");
        List<InterviewQuestion> questions = new ArrayList<>();

        // CORE JAVA
        questions.add(InterviewQuestion.builder()
                .title("Explain JVM, JRE, and JDK architecture")
                .category("CORE_JAVA")
                .subcategory("Java Basics")
                .difficulty("BEGINNER")
                .questionType("CONCEPTUAL")
                .questionText("What is the difference between JDK, JRE, and JVM? How does Java achieve platform independence?")
                .correctAnswer("JDK (Java Development Kit) is the complete software development package containing JRE and development tools (javac, debugger). JRE (Java Runtime Environment) provides JVM and core libraries to run Java programs. JVM (Java Virtual Machine) executes compiled bytecode (.class) via JIT compilation and interpreter.")
                .explanation("Java source (.java) compiles to platform-independent bytecode (.class). Any platform with a platform-specific JVM can execute this bytecode ('Write Once, Run Anywhere').")
                .exampleCode("javac HelloWorld.java // compiles to HelloWorld.class\njava HelloWorld      // JVM executes bytecode")
                .interviewTip("Always emphasize: 'Java is platform independent, but the JVM itself is platform dependent.'")
                .isFrequentlyAsked(true)
                .build());

        questions.add(InterviewQuestion.builder()
                .title("String Immutability and String Pool")
                .category("CORE_JAVA")
                .subcategory("Strings")
                .difficulty("INTERMEDIATE")
                .questionType("CONCEPTUAL")
                .questionText("Why are Strings immutable in Java and how does the String Constant Pool work?")
                .correctAnswer("Strings are immutable for security, thread safety, synchronization, and caching. When a string literal is created, the JVM checks the String Constant Pool in the Heap. If it exists, the reference is reused. If not, a new string literal is added to the pool.")
                .explanation("Because Strings cannot be mutated after creation, multiple threads can safely share string references without lock contention.")
                .exampleCode("String s1 = \"CodeCoach\";\nString s2 = \"CodeCoach\"; // Reuses s1 reference from pool\nString s3 = new String(\"CodeCoach\"); // Creates new object in Heap")
                .interviewTip("Mention StringBuilder (not synchronized, faster) vs StringBuffer (synchronized, thread-safe) for mutable text concatenation.")
                .isFrequentlyAsked(true)
                .build());

        questions.add(InterviewQuestion.builder()
                .title("Exception Handling: Checked vs Unchecked")
                .category("CORE_JAVA")
                .subcategory("Exception Handling")
                .difficulty("INTERMEDIATE")
                .questionType("CONCEPTUAL")
                .questionText("What is the difference between Checked and Unchecked Exceptions in Java?")
                .correctAnswer("Checked exceptions (subclasses of Exception except RuntimeException) are verified at compile-time and must be caught or declared using 'throws'. Unchecked exceptions (subclasses of RuntimeException and Error) occur at runtime due to programming bugs (e.g., NullPointerException, ArrayIndexOutOfBoundsException) and do not force compile-time handling.")
                .explanation("Checked exceptions represent recoverable scenarios (e.g., FileNotFoundException, SQLException). Unchecked represent structural logic flaws.")
                .exampleCode("try {\n    FileReader fr = new FileReader(\"test.txt\"); // Checked\n} catch (IOException e) {\n    e.printStackTrace();\n}")
                .interviewTip("Remember: Errors (OutOfMemoryError, StackOverflowError) are unchecked and should generally not be caught.")
                .isFrequentlyAsked(true)
                .build());

        // OOP
        questions.add(InterviewQuestion.builder()
                .title("Four Pillars of Object-Oriented Programming")
                .category("OOP")
                .subcategory("OOP Basics")
                .difficulty("BEGINNER")
                .questionType("CONCEPTUAL")
                .questionText("Explain Encapsulation, Inheritance, Polymorphism, and Abstraction with real-world examples.")
                .correctAnswer("Encapsulation bundles data and methods together with access specifiers. Inheritance allows classes to acquire properties and behaviors of another class. Polymorphism allows one interface to take multiple forms (overloading & overriding). Abstraction hides internal implementation details and shows only essential functionality.")
                .explanation("These four pillars facilitate clean modularity, code reusability, loose coupling, and maintainability in enterprise software.")
                .exampleCode("abstract class Vehicle {\n    abstract void drive();\n}\nclass Car extends Vehicle {\n    private int speed; // Encapsulation\n    @Override void drive() { System.out.println(\"Driving car\"); } // Polymorphism\n}")
                .interviewTip("Use the 'Bank Account' or 'Vehicle' analogy to explain all four in under 90 seconds.")
                .isFrequentlyAsked(true)
                .build());

        questions.add(InterviewQuestion.builder()
                .title("Method Overloading vs Method Overriding")
                .category("OOP")
                .subcategory("Polymorphism")
                .difficulty("BEGINNER")
                .questionType("CONCEPTUAL")
                .questionText("What are the key differences between Method Overloading and Method Overriding?")
                .correctAnswer("Overloading happens in the same class with same method name but different parameter list (compile-time/static polymorphism). Overriding happens in parent-child relationship with exact same signature and return type (or covariant) (runtime/dynamic polymorphism).")
                .explanation("Static methods and final methods can be overloaded, but cannot be overridden.")
                .exampleCode("// Overloading: calculate(int a), calculate(int a, int b)\n// Overriding: Parent.makeSound() -> Dog.makeSound()")
                .interviewTip("Remember to mention covariant return types and that access modifier cannot be more restrictive in overridden methods.")
                .isFrequentlyAsked(true)
                .build());

        // ADVANCED JAVA
        questions.add(InterviewQuestion.builder()
                .title("Internal Working of HashMap in Java")
                .category("ADVANCED_JAVA")
                .subcategory("Collections Framework")
                .difficulty("ADVANCED")
                .questionType("CONCEPTUAL")
                .questionText("Explain the internal working of HashMap in Java 8, including hashing, bucket indexing, collisions, and treeification.")
                .correctAnswer("HashMap uses an array of Node<K,V> buckets. It calculates index = (n - 1) & hash(key). In case of collision, nodes are chained in a LinkedList. In Java 8+, if a bucket's collision chain exceeds TREEIFY_THRESHOLD (8) and total table capacity >= 64, the list converts into a Red-Black Tree (TreeNode), reducing lookup from O(n) to O(log n).")
                .explanation("Default load factor is 0.75 and initial capacity is 16. Resizing doubles the bucket array when size exceeds threshold.")
                .exampleCode("Map<String, Integer> map = new HashMap<>();\nmap.put(\"Java\", 100); // calls key.hashCode() -> hash() -> bucket index")
                .interviewTip("Always explain the equals() and hashCode() contract: if two objects are equal according to equals(), they must return the identical hashCode().")
                .isFrequentlyAsked(true)
                .build());

        questions.add(InterviewQuestion.builder()
                .title("Java Streams API and Lazy Evaluation")
                .category("ADVANCED_JAVA")
                .subcategory("Streams & Lambdas")
                .difficulty("INTERMEDIATE")
                .questionType("CONCEPTUAL")
                .questionText("How do Java 8 Streams process data? What is the difference between Intermediate and Terminal operations?")
                .correctAnswer("Streams provide a declarative pipeline to process collections. Intermediate operations (filter, map, sorted) return a new Stream and are lazily evaluated—they execute only when a terminal operation (collect, count, forEach, reduce) is invoked.")
                .explanation("Lazy evaluation allows short-circuiting (e.g. findFirst(), limit()) without traversing the entire collection unnecessarily.")
                .exampleCode("List<String> result = list.stream()\n    .filter(s -> s.startsWith(\"C\"))\n    .map(String::toUpperCase)\n    .collect(Collectors.toList());")
                .interviewTip("Emphasize that streams cannot be reused once consumed by a terminal operation.")
                .isFrequentlyAsked(true)
                .build());

        // SPRING
        questions.add(InterviewQuestion.builder()
                .title("Dependency Injection & Inversion of Control (IoC)")
                .category("SPRING")
                .subcategory("Spring Framework")
                .difficulty("BEGINNER")
                .questionType("CONCEPTUAL")
                .questionText("What is Inversion of Control (IoC) and how does Spring implement Dependency Injection?")
                .correctAnswer("IoC is a software design principle where control of object creation and lifecycle management is transferred from application code to a framework container. Spring IoC container implements this via Dependency Injection (DI) using Constructor injection, Setter injection, or Field injection (@Autowired).")
                .explanation("Constructor injection is recommended by Spring because it guarantees immutability, facilitates unit testing with mocks, and prevents NullPointerExceptions.")
                .exampleCode("@Service\npublic class UserService {\n    private final UserRepository repo;\n    public UserService(UserRepository repo) {\n        this.repo = repo; // Constructor injection\n    }\n}")
                .interviewTip("Explain why constructor injection is preferred over field injection (@Autowired on private fields).")
                .isFrequentlyAsked(true)
                .build());

        questions.add(InterviewQuestion.builder()
                .title("Spring Boot Auto-Configuration mechanism")
                .category("SPRING")
                .subcategory("Spring Boot")
                .difficulty("INTERMEDIATE")
                .questionType("CONCEPTUAL")
                .questionText("How does @SpringBootApplication and @EnableAutoConfiguration work under the hood?")
                .correctAnswer("@SpringBootApplication combines @Configuration, @EnableAutoConfiguration, and @ComponentScan. Auto-configuration scans META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports and uses @Conditional annotations (@ConditionalOnClass, @ConditionalOnMissingBean) to instantiate beans automatically based on classpath dependencies.")
                .explanation("For instance, having mysql-connector-j and spring-boot-starter-data-jpa automatically activates DataSource and Hibernate JPA configuration.")
                .exampleCode("@SpringBootApplication\npublic class App {\n    public static void main(String[] args) { SpringApplication.run(App.class, args); }\n}")
                .interviewTip("Mention that auto-configurations can be excluded using @SpringBootApplication(exclude = {DataSourceAutoConfiguration.class}).")
                .isFrequentlyAsked(true)
                .build());

        // DATABASE
        questions.add(InterviewQuestion.builder()
                .title("SQL Joins: INNER, LEFT, RIGHT, FULL OUTER")
                .category("DATABASE")
                .subcategory("Joins")
                .difficulty("BEGINNER")
                .questionType("CONCEPTUAL")
                .questionText("Explain the difference between INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN with visual mental models.")
                .correctAnswer("INNER JOIN returns records that have matching values in both tables. LEFT JOIN returns all records from the left table, and the matched records from the right table (with NULL for non-matches). RIGHT JOIN returns all from the right and matched from left. FULL OUTER JOIN returns all rows when there is a match in either left or right table.")
                .explanation("In MySQL, FULL OUTER JOIN is achieved by doing a UNION between a LEFT JOIN and a RIGHT JOIN.")
                .exampleCode("SELECT u.name, o.total \nFROM users u \nLEFT JOIN orders o ON u.id = o.user_id;")
                .interviewTip("Always mention indexed foreign keys significantly optimize JOIN execution plans.")
                .isFrequentlyAsked(true)
                .build());

        questions.add(InterviewQuestion.builder()
                .title("Database Indexing & B-Trees")
                .category("DATABASE")
                .subcategory("Performance")
                .difficulty("ADVANCED")
                .questionType("CONCEPTUAL")
                .questionText("How do database indexes improve query performance and what are the trade-offs?")
                .correctAnswer("Indexes are auxiliary data structures (typically B-Tree or B+Tree) that allow logarithmic O(log N) lookup instead of full table scans O(N). Trade-offs include increased storage overhead and slower write operations (INSERT, UPDATE, DELETE) because every index must be rebalanced.")
                .explanation("Composite indexes follow the 'leftmost prefix rule'. Clustered indexes dictate the physical ordering of table rows (usually Primary Key).")
                .exampleCode("CREATE INDEX idx_user_email ON users(email);\nEXPLAIN SELECT * FROM users WHERE email = 'test@example.com';")
                .interviewTip("Mention using EXPLAIN in MySQL to inspect whether an index is effectively used (type: ref or const vs ALL).")
                .isFrequentlyAsked(true)
                .build());

        // FRONTEND
        questions.add(InterviewQuestion.builder()
                .title("React Virtual DOM & Reconciliation")
                .category("FRONTEND")
                .subcategory("React")
                .difficulty("INTERMEDIATE")
                .questionType("CONCEPTUAL")
                .questionText("What is the Virtual DOM and how does React's Diffing algorithm (Reconciliation) work?")
                .correctAnswer("The Virtual DOM is a lightweight in-memory JavaScript representation of the actual DOM. When state changes, React creates a new VDOM tree, computes the difference with the previous VDOM tree using a heuristic O(n) diffing algorithm, and batch-updates only the changed elements in the real DOM (Reconciliation).")
                .explanation("Key props in lists allow React to identify which items have changed, been added, or been removed, preventing unnecessary re-renders.")
                .exampleCode("const [count, setCount] = useState(0);\n// When count updates, React diffs and patches only the changed node")
                .interviewTip("Never use list index as a key if items can be reordered, inserted, or deleted.")
                .isFrequentlyAsked(true)
                .build());

        questions.add(InterviewQuestion.builder()
                .title("useEffect Hook Lifecycle and Cleanup")
                .category("FRONTEND")
                .subcategory("Hooks")
                .difficulty("INTERMEDIATE")
                .questionType("CONCEPTUAL")
                .questionText("How does the useEffect dependency array work and when should you return a cleanup function?")
                .correctAnswer("useEffect runs side effects in functional components. If the dependency array is omitted, it runs after every render. If empty [], it runs once after initial mount. If it contains variables [a, b], it runs when any variable changes. The returned cleanup function executes before component unmount or before re-running the effect on dependency change.")
                .explanation("Cleanup functions are crucial for clearing timers, canceling network requests, and unsubscribing from event listeners to prevent memory leaks.")
                .exampleCode("useEffect(() => {\n    const timer = setInterval(fetchData, 5000);\n    return () => clearInterval(timer); // Cleanup\n}, []);")
                .interviewTip("Explain stale closure bugs when dependencies are omitted from the dependency array.")
                .isFrequentlyAsked(true)
                .build());

        // MCQs
        questions.add(InterviewQuestion.builder()
                .title("MCQ: Default Value of Boolean in Java")
                .category("CORE_JAVA")
                .subcategory("Variables and Data Types")
                .difficulty("BEGINNER")
                .questionType("MCQ")
                .questionText("What is the default value of a boolean instance variable in a Java class?")
                .optionsJson("[\"false\", \"true\", \"null\", \"0\"]")
                .correctAnswer("false")
                .explanation("Primitive boolean instance and static variables in Java default to false. Local variables have no default and must be explicitly initialized before use.")
                .exampleCode("class Demo {\n    boolean flag; // defaults to false\n}")
                .interviewTip("Primitive booleans default to false, whereas wrapper Boolean object references default to null.")
                .isFrequentlyAsked(false)
                .build());

        questions.add(InterviewQuestion.builder()
                .title("MCQ: Spring Boot Default Embedded Web Server")
                .category("SPRING")
                .subcategory("Spring Boot")
                .difficulty("BEGINNER")
                .questionType("MCQ")
                .questionText("What is the default embedded servlet container provided by spring-boot-starter-web?")
                .optionsJson("[\"Apache Tomcat\", \"Jetty\", \"Undertow\", \"GlassFish\"]")
                .correctAnswer("Apache Tomcat")
                .explanation("By default, spring-boot-starter-web includes Tomcat. You can swap it for Jetty or Undertow by excluding tomcat and adding the alternative starter.")
                .exampleCode("<!-- Exclude Tomcat and include Jetty in pom.xml if desired -->")
                .interviewTip("Port can be customized using server.port in application.properties.")
                .isFrequentlyAsked(false)
                .build());

        questionRepository.saveAll(questions);
        logger.info("Successfully seeded {} interview questions.", questions.size());
    }

    private void seedCodingProblems() {
        if (problemRepository.count() > 0) {
            logger.info("Coding problems already seeded. Skipping.");
            return;
        }

        logger.info("Seeding 15 standard algorithmic coding problems...");
        List<CodingProblem> problems = new ArrayList<>();

        // 1. Reverse a String
        problems.add(CodingProblem.builder()
                .orderIndex(1)
                .title("Reverse a String")
                .slug("reverse-a-string")
                .difficulty("Easy")
                .category("Strings")
                .description("Write a Java function to reverse a given string without using built-in reverse methods.")
                .constraintsText("1 <= str.length() <= 10^5\nString contains printable ASCII characters.")
                .sampleInput("\"CodeCoach\"")
                .sampleOutput("\"hcaoCedoC\"")
                .expectedOutput("hcaoCedoC")
                .starterCodeJava("public class Solution {\n    public static String reverseString(String s) {\n        // Write your code here\n        return \"\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(reverseString(\"CodeCoach\"));\n    }\n}")
                .solutionCodeJava("public class Solution {\n    public static String reverseString(String s) {\n        char[] chars = s.toCharArray();\n        int left = 0, right = chars.length - 1;\n        while (left < right) {\n            char temp = chars[left];\n            chars[left] = chars[right];\n            chars[right] = temp;\n            left++;\n            right--;\n        }\n        return new String(chars);\n    }\n}")
                .testCasesJson("[{\"input\":\"CodeCoach\",\"expectedOutput\":\"hcaoCedoC\",\"isHidden\":false},{\"input\":\"Hello World\",\"expectedOutput\":\"dlroW olleH\",\"isHidden\":false},{\"input\":\"Java\",\"expectedOutput\":\"avaJ\",\"isHidden\":true}]")
                .hintsJson("[\"Use a two-pointer approach swapping characters from both ends.\", \"Converting to a char array enables in-place swapping.\"]")
                .build());

        // 2. Palindrome Number
        problems.add(CodingProblem.builder()
                .orderIndex(2)
                .title("Palindrome Number")
                .slug("palindrome-number")
                .difficulty("Easy")
                .category("Math")
                .description("Given an integer x, return true if x is a palindrome, and false otherwise. An integer is a palindrome when it reads the same forward and backward.")
                .constraintsText("-2^31 <= x <= 2^31 - 1")
                .sampleInput("121")
                .sampleOutput("true")
                .expectedOutput("true")
                .starterCodeJava("public class Solution {\n    public static boolean isPalindrome(int x) {\n        // Write your code here\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isPalindrome(121));\n    }\n}")
                .solutionCodeJava("public class Solution {\n    public static boolean isPalindrome(int x) {\n        if (x < 0 || (x % 10 == 0 && x != 0)) return false;\n        int reversed = 0;\n        int original = x;\n        while (x > 0) {\n            reversed = reversed * 10 + x % 10;\n            x /= 10;\n        }\n        return original == reversed;\n    }\n}")
                .testCasesJson("[{\"input\":\"121\",\"expectedOutput\":\"true\",\"isHidden\":false},{\"input\":\"-121\",\"expectedOutput\":\"false\",\"isHidden\":false},{\"input\":\"10\",\"expectedOutput\":\"false\",\"isHidden\":true}]")
                .hintsJson("[\"Negative numbers can never be palindromes due to the leading minus sign.\", \"Extract digits from the right using modulo 10.\"]")
                .build());

        // 3. Prime Number
        problems.add(CodingProblem.builder()
                .orderIndex(3)
                .title("Prime Number Check")
                .slug("prime-number-check")
                .difficulty("Easy")
                .category("Math")
                .description("Given an integer n, determine whether it is a prime number (greater than 1 with no positive divisors other than 1 and itself).")
                .constraintsText("1 <= n <= 10^9")
                .sampleInput("29")
                .sampleOutput("true")
                .expectedOutput("true")
                .starterCodeJava("public class Solution {\n    public static boolean isPrime(int n) {\n        // Write your code here\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isPrime(29));\n    }\n}")
                .solutionCodeJava("public class Solution {\n    public static boolean isPrime(int n) {\n        if (n <= 1) return false;\n        if (n <= 3) return true;\n        if (n % 2 == 0 || n % 3 == 0) return false;\n        for (int i = 5; i * i <= n; i += 6) {\n            if (n % i == 0 || n % (i + 2) == 0) return false;\n        }\n        return true;\n    }\n}")
                .testCasesJson("[{\"input\":\"29\",\"expectedOutput\":\"true\",\"isHidden\":false},{\"input\":\"1\",\"expectedOutput\":\"false\",\"isHidden\":false},{\"input\":\"49\",\"expectedOutput\":\"false\",\"isHidden\":true}]")
                .hintsJson("[\"You only need to check factors up to the square root of n.\"]")
                .build());

        // 4. Fibonacci Series
        problems.add(CodingProblem.builder()
                .orderIndex(4)
                .title("Fibonacci Number")
                .slug("fibonacci-number")
                .difficulty("Easy")
                .category("Math")
                .description("Compute the n-th Fibonacci number where F(0) = 0, F(1) = 1, and F(n) = F(n-1) + F(n-2) for n > 1.")
                .constraintsText("0 <= n <= 30")
                .sampleInput("6")
                .sampleOutput("8")
                .expectedOutput("8")
                .starterCodeJava("public class Solution {\n    public static int fib(int n) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(fib(6));\n    }\n}")
                .solutionCodeJava("public class Solution {\n    public static int fib(int n) {\n        if (n <= 1) return n;\n        int a = 0, b = 1;\n        for (int i = 2; i <= n; i++) {\n            int temp = a + b;\n            a = b;\n            b = temp;\n        }\n        return b;\n    }\n}")
                .testCasesJson("[{\"input\":\"6\",\"expectedOutput\":\"8\",\"isHidden\":false},{\"input\":\"0\",\"expectedOutput\":\"0\",\"isHidden\":false},{\"input\":\"10\",\"expectedOutput\":\"55\",\"isHidden\":true}]")
                .hintsJson("[\"An iterative loop with two variables achieves O(n) time and O(1) space.\"]")
                .build());

        // 5. Factorial
        problems.add(CodingProblem.builder()
                .orderIndex(5)
                .title("Factorial of a Number")
                .slug("factorial-of-a-number")
                .difficulty("Easy")
                .category("Math")
                .description("Calculate the factorial of a non-negative integer n (n! = n * (n-1) * ... * 1).")
                .constraintsText("0 <= n <= 20")
                .sampleInput("5")
                .sampleOutput("120")
                .expectedOutput("120")
                .starterCodeJava("public class Solution {\n    public static long factorial(int n) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(factorial(5));\n    }\n}")
                .solutionCodeJava("public class Solution {\n    public static long factorial(int n) {\n        long result = 1;\n        for (int i = 2; i <= n; i++) {\n            result *= i;\n        }\n        return result;\n    }\n}")
                .testCasesJson("[{\"input\":\"5\",\"expectedOutput\":\"120\",\"isHidden\":false},{\"input\":\"0\",\"expectedOutput\":\"1\",\"isHidden\":false},{\"input\":\"10\",\"expectedOutput\":\"3628800\",\"isHidden\":true}]")
                .hintsJson("[\"Remember that 0! = 1.\", \"Use 64-bit long to prevent integer overflow.\"]")
                .build());

        // 6. Find Largest Number in Array
        problems.add(CodingProblem.builder()
                .orderIndex(6)
                .title("Find Largest Number")
                .slug("find-largest-number")
                .difficulty("Easy")
                .category("Arrays")
                .description("Given an array of integers, find and return the maximum element present in the array.")
                .constraintsText("1 <= nums.length <= 10^5\n-10^9 <= nums[i] <= 10^9")
                .sampleInput("[3, 7, 2, 9, 5]")
                .sampleOutput("9")
                .expectedOutput("9")
                .starterCodeJava("public class Solution {\n    public static int findMax(int[] nums) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findMax(new int[]{3, 7, 2, 9, 5}));\n    }\n}")
                .solutionCodeJava("public class Solution {\n    public static int findMax(int[] nums) {\n        int max = nums[0];\n        for (int num : nums) {\n            if (num > max) max = num;\n        }\n        return max;\n    }\n}")
                .testCasesJson("[{\"input\":\"[3, 7, 2, 9, 5]\",\"expectedOutput\":\"9\",\"isHidden\":false},{\"input\":\"[-5, -2, -9]\",\"expectedOutput\":\"-2\",\"isHidden\":false}]")
                .hintsJson("[\"Initialize max with the first element, not 0, to handle all-negative arrays.\"]")
                .build());

        // 7. Find Second Largest Number
        problems.add(CodingProblem.builder()
                .orderIndex(7)
                .title("Find Second Largest Number")
                .slug("find-second-largest-number")
                .difficulty("Medium")
                .category("Arrays")
                .description("Given an array of integers, find the second largest distinct number in a single traversal.")
                .constraintsText("2 <= nums.length <= 10^5\n-10^9 <= nums[i] <= 10^9")
                .sampleInput("[12, 35, 1, 10, 34, 1]")
                .sampleOutput("34")
                .expectedOutput("34")
                .starterCodeJava("public class Solution {\n    public static int findSecondLargest(int[] nums) {\n        // Write your code here\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findSecondLargest(new int[]{12, 35, 1, 10, 34, 1}));\n    }\n}")
                .solutionCodeJava("public class Solution {\n    public static int findSecondLargest(int[] nums) {\n        int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;\n        for (int num : nums) {\n            if (num > first) {\n                second = first;\n                first = num;\n            } else if (num > second && num != first) {\n                second = num;\n            }\n        }\n        return second == Integer.MIN_VALUE ? -1 : second;\n    }\n}")
                .testCasesJson("[{\"input\":\"[12, 35, 1, 10, 34, 1]\",\"expectedOutput\":\"34\",\"isHidden\":false},{\"input\":\"[10, 10, 10]\",\"expectedOutput\":\"-1\",\"isHidden\":false}]")
                .hintsJson("[\"Keep two variables: firstMax and secondMax.\", \"Update secondMax whenever a new firstMax is found.\"]")
                .build());

        // 8. Find Duplicate Elements
        problems.add(CodingProblem.builder()
                .orderIndex(8)
                .title("Find Duplicate Elements")
                .slug("find-duplicate-elements")
                .difficulty("Medium")
                .category("Arrays")
                .description("Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.")
                .constraintsText("1 <= nums.length <= 10^5\n-10^9 <= nums[i] <= 10^9")
                .sampleInput("[1, 2, 3, 1]")
                .sampleOutput("true")
                .expectedOutput("true")
                .starterCodeJava("public class Solution {\n    public static boolean containsDuplicate(int[] nums) {\n        // Write your code here\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(containsDuplicate(new int[]{1, 2, 3, 1}));\n    }\n}")
                .solutionCodeJava("import java.util.HashSet;\nimport java.util.Set;\n\npublic class Solution {\n    public static boolean containsDuplicate(int[] nums) {\n        Set<Integer> seen = new HashSet<>();\n        for (int num : nums) {\n            if (!seen.add(num)) return true;\n        }\n        return false;\n    }\n}")
                .testCasesJson("[{\"input\":\"[1, 2, 3, 1]\",\"expectedOutput\":\"true\",\"isHidden\":false},{\"input\":\"[1, 2, 3, 4]\",\"expectedOutput\":\"false\",\"isHidden\":false}]")
                .hintsJson("[\"A HashSet provides O(1) average lookup and insertion.\"]")
                .build());

        // 9. Remove Duplicate Characters
        problems.add(CodingProblem.builder()
                .orderIndex(9)
                .title("Remove Duplicate Characters")
                .slug("remove-duplicate-characters")
                .difficulty("Easy")
                .category("Strings")
                .description("Given a string s, remove all duplicate characters, preserving only the first occurrence of each character.")
                .constraintsText("1 <= s.length <= 10^4\ns contains ASCII characters.")
                .sampleInput("\"programming\"")
                .sampleOutput("\"progami\"")
                .expectedOutput("progami")
                .starterCodeJava("public class Solution {\n    public static String removeDuplicates(String s) {\n        // Write your code here\n        return \"\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(removeDuplicates(\"programming\"));\n    }\n}")
                .solutionCodeJava("import java.util.LinkedHashSet;\nimport java.util.Set;\n\npublic class Solution {\n    public static String removeDuplicates(String s) {\n        Set<Character> set = new LinkedHashSet<>();\n        for (char c : s.toCharArray()) {\n            set.add(c);\n        }\n        StringBuilder sb = new StringBuilder();\n        for (char c : set) {\n            sb.append(c);\n        }\n        return sb.toString();\n    }\n}")
                .testCasesJson("[{\"input\":\"programming\",\"expectedOutput\":\"progami\",\"isHidden\":false},{\"input\":\"banana\",\"expectedOutput\":\"ban\",\"isHidden\":false}]")
                .hintsJson("[\"LinkedHashSet preserves the original insertion order while eliminating duplicates.\"]")
                .build());

        // 10. Character Frequency
        problems.add(CodingProblem.builder()
                .orderIndex(10)
                .title("Character Frequency")
                .slug("character-frequency")
                .difficulty("Easy")
                .category("Strings")
                .description("Given a string s, return a string representation of each character's count in order of first appearance (e.g., 'a2b3').")
                .constraintsText("1 <= s.length <= 10^4")
                .sampleInput("\"aabccc\"")
                .sampleOutput("\"a2b1c3\"")
                .expectedOutput("a2b1c3")
                .starterCodeJava("public class Solution {\n    public static String getFrequency(String s) {\n        // Write your code here\n        return \"\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(getFrequency(\"aabccc\"));\n    }\n}")
                .solutionCodeJava("import java.util.LinkedHashMap;\nimport java.util.Map;\n\npublic class Solution {\n    public static String getFrequency(String s) {\n        Map<Character, Integer> counts = new LinkedHashMap<>();\n        for (char c : s.toCharArray()) {\n            counts.put(c, counts.getOrDefault(c, 0) + 1);\n        }\n        StringBuilder sb = new StringBuilder();\n        for (Map.Entry<Character, Integer> entry : counts.entrySet()) {\n            sb.append(entry.getKey()).append(entry.getValue());\n        }\n        return sb.toString();\n    }\n}")
                .testCasesJson("[{\"input\":\"aabccc\",\"expectedOutput\":\"a2b1c3\",\"isHidden\":false},{\"input\":\"hello\",\"expectedOutput\":\"h1e1l2o1\",\"isHidden\":false}]")
                .hintsJson("[\"LinkedHashMap remembers insertion order while counting frequencies.\"]")
                .build());

        // 11. Array Sorting (Merge Sort / Quick Sort)
        problems.add(CodingProblem.builder()
                .orderIndex(11)
                .title("Array Sorting")
                .slug("array-sorting")
                .difficulty("Medium")
                .category("Arrays")
                .description("Sort an array of integers in non-decreasing order in O(n log n) time.")
                .constraintsText("1 <= nums.length <= 5 * 10^4\n-10^5 <= nums[i] <= 10^5")
                .sampleInput("[5, 2, 3, 1]")
                .sampleOutput("[1, 2, 3, 5]")
                .expectedOutput("[1, 2, 3, 5]")
                .starterCodeJava("public class Solution {\n    public static int[] sortArray(int[] nums) {\n        // Write your code here\n        return nums;\n    }\n\n    public static void main(String[] args) {\n        int[] res = sortArray(new int[]{5, 2, 3, 1});\n        for(int n : res) System.out.print(n + \" \");\n    }\n}")
                .solutionCodeJava("import java.util.Arrays;\n\npublic class Solution {\n    public static int[] sortArray(int[] nums) {\n        Arrays.sort(nums);\n        return nums;\n    }\n}")
                .testCasesJson("[{\"input\":\"[5, 2, 3, 1]\",\"expectedOutput\":\"[1, 2, 3, 5]\",\"isHidden\":false}]")
                .hintsJson("[\"Merge Sort or QuickSort guarantees O(n log n) average time complexity.\"]")
                .build());

        // 12. Count Vowels
        problems.add(CodingProblem.builder()
                .orderIndex(12)
                .title("Count Vowels in String")
                .slug("count-vowels-in-string")
                .difficulty("Easy")
                .category("Strings")
                .description("Given a string s, count and return the total number of vowels ('a', 'e', 'i', 'o', 'u', case-insensitive).")
                .constraintsText("0 <= s.length <= 10^4")
                .sampleInput("\"CodeCoach AI\"")
                .sampleOutput("6")
                .expectedOutput("6")
                .starterCodeJava("public class Solution {\n    public static int countVowels(String s) {\n        // Write your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countVowels(\"CodeCoach AI\"));\n    }\n}")
                .solutionCodeJava("public class Solution {\n    public static int countVowels(String s) {\n        int count = 0;\n        String lower = s.toLowerCase();\n        for (char c : lower.toCharArray()) {\n            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {\n                count++;\n            }\n        }\n        return count;\n    }\n}")
                .testCasesJson("[{\"input\":\"CodeCoach AI\",\"expectedOutput\":\"6\",\"isHidden\":false},{\"input\":\"xyz\",\"expectedOutput\":\"0\",\"isHidden\":false}]")
                .hintsJson("[\"Convert characters to lowercase to handle both upper and lower case uniformly.\"]")
                .build());

        // 13. Reverse an Array
        problems.add(CodingProblem.builder()
                .orderIndex(13)
                .title("Reverse an Array")
                .slug("reverse-an-array")
                .difficulty("Easy")
                .category("Arrays")
                .description("Reverse an array of integers in-place with O(1) additional memory.")
                .constraintsText("1 <= nums.length <= 10^5")
                .sampleInput("[1, 2, 3, 4, 5]")
                .sampleOutput("[5, 4, 3, 2, 1]")
                .expectedOutput("[5, 4, 3, 2, 1]")
                .starterCodeJava("public class Solution {\n    public static void reverseArray(int[] nums) {\n        // Write your code here (in-place)\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {1, 2, 3, 4, 5};\n        reverseArray(arr);\n        for(int n : arr) System.out.print(n + \" \");\n    }\n}")
                .solutionCodeJava("public class Solution {\n    public static void reverseArray(int[] nums) {\n        int left = 0, right = nums.length - 1;\n        while (left < right) {\n            int temp = nums[left];\n            nums[left] = nums[right];\n            nums[right] = temp;\n            left++;\n            right--;\n        }\n    }\n}")
                .testCasesJson("[{\"input\":\"[1, 2, 3, 4, 5]\",\"expectedOutput\":\"[5, 4, 3, 2, 1]\",\"isHidden\":false}]")
                .hintsJson("[\"Use two pointers swapping the left and right elements towards the center.\"]")
                .build());

        // 14. Sum of Array Elements
        problems.add(CodingProblem.builder()
                .orderIndex(14)
                .title("Sum of Array Elements")
                .slug("sum-of-array-elements")
                .difficulty("Easy")
                .category("Arrays")
                .description("Given an integer array nums, calculate and return the sum of all its elements. Ensure prevention of 32-bit overflow by using long.")
                .constraintsText("1 <= nums.length <= 10^5\n-10^9 <= nums[i] <= 10^9")
                .sampleInput("[10, 20, 30, 40]")
                .sampleOutput("100")
                .expectedOutput("100")
                .starterCodeJava("public class Solution {\n    public static long arraySum(int[] nums) {\n        // Write your code here\n        return 0L;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(arraySum(new int[]{10, 20, 30, 40}));\n    }\n}")
                .solutionCodeJava("public class Solution {\n    public static long arraySum(int[] nums) {\n        long total = 0;\n        for (int num : nums) {\n            total += num;\n        }\n        return total;\n    }\n}")
                .testCasesJson("[{\"input\":\"[10, 20, 30, 40]\",\"expectedOutput\":\"100\",\"isHidden\":false},{\"input\":\"[-5, 5]\",\"expectedOutput\":\"0\",\"isHidden\":false}]")
                .hintsJson("[\"Accumulate sum into a 64-bit long variable.\"]")
                .build());

        // 15. Check Armstrong Number
        problems.add(CodingProblem.builder()
                .orderIndex(15)
                .title("Check Armstrong Number")
                .slug("check-armstrong-number")
                .difficulty("Medium")
                .category("Math")
                .description("An Armstrong number (narcissistic number) of order k is a number that is equal to the sum of its own digits each raised to the power of k. Given an integer n, determine if it is an Armstrong number.")
                .constraintsText("1 <= n <= 10^8")
                .sampleInput("153")
                .sampleOutput("true")
                .expectedOutput("true")
                .starterCodeJava("public class Solution {\n    public static boolean isArmstrong(int n) {\n        // Write your code here\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isArmstrong(153));\n    }\n}")
                .solutionCodeJava("public class Solution {\n    public static boolean isArmstrong(int n) {\n        int original = n;\n        int digits = String.valueOf(n).length();\n        long sum = 0;\n        int temp = n;\n        while (temp > 0) {\n            int digit = temp % 10;\n            sum += (long) Math.pow(digit, digits);\n            temp /= 10;\n        }\n        return sum == original;\n    }\n}")
                .testCasesJson("[{\"input\":\"153\",\"expectedOutput\":\"true\",\"isHidden\":false},{\"input\":\"120\",\"expectedOutput\":\"false\",\"isHidden\":false},{\"input\":\"370\",\"expectedOutput\":\"true\",\"isHidden\":true}]")
                .hintsJson("[\"First compute the number of digits k, then sum each digit raised to power k.\"]")
                .build());

        problemRepository.saveAll(problems);
        logger.info("Successfully seeded {} coding problems.", problems.size());
    }
}
