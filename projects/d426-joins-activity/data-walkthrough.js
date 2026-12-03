// data-walkthrough.js
// Stages 02 (Guided), 03 (Practice), and 04 (Mastery)

const WALKTHROUGH_DATA = {
  // =========================================================================
  // STAGE 02: 3 GUIDED WALKTHROUGHS (Step-by-Step Interactive Dissection)
  // =========================================================================
  guided: [
    {
      id: "g-1",
      type: "inner",
      stem: "Which SQL statement performs a join between Employee and Department to return only employees who are assigned to a valid department?",
      options: [
        "SELECT * FROM Employee FULL JOIN Department ON Employee.DeptID = Department.DeptID;",
        "SELECT * FROM Employee INNER JOIN Department ON Employee.DeptID = Department.DeptID;",
        "SELECT * FROM Employee LEFT JOIN Department ON Employee.DeptID = Department.DeptID;",
        "SELECT * FROM Employee RIGHT JOIN Department ON Employee.DeptID = Department.DeptID;"
      ],
      correctIndex: 1,
      eliminatedIndices: [0, 2, 3],
      matchNudge: "Wait—if we return ALL records from Employee, wouldn't that also include employees who do NOT have a valid department (NULL)? Re-read the question: does it ask for everyone, or ONLY employees assigned to a valid department?",
      matchConfirm: "Spot on! Because we only want records that match in both tables, our Decision Roadmap tells us right away that we need an INNER JOIN.",
      finalExplanation: "Option B uses INNER JOIN to return only rows where Employee.DeptID matches a valid Department.DeptID."
    },
    {
      id: "g-2",
      type: "outer",
      stem: "Which SQL statement performs a join between Orders and Customers to include all customers regardless of whether they have placed orders?",
      options: [
        "SELECT * FROM Orders FULL JOIN Customers ON Orders.CustomerID = Customers.CustomerID;",
        "SELECT * FROM Orders INNER JOIN Customers ON Orders.CustomerID = Customers.CustomerID;",
        "SELECT * FROM Customers LEFT JOIN Orders ON Customers.CustomerID = Orders.CustomerID;",
        "SELECT * FROM Customers RIGHT JOIN Orders ON Customers.CustomerID = Orders.CustomerID;"
      ],
      correctIndex: 2,
      eliminatedIndices: [0, 1],
      candidateIndices: [2, 3],
      tableChoices: ["Customers", "Orders"],
      targetTable: "Customers",
      otherTable: "Orders",
      targetPosition: "left", // Position of targetTable in the candidate options
      matchNudge: "Think about this: if we only return matching records in both tables, would we see customers who have NEVER placed an order? Look closely at the phrase 'regardless of whether they have placed orders.'",
      matchConfirm: "Correct! 'Regardless of whether they have placed orders' tells us we need unmatched rows from one specific table.",
      targetNudge: "Look back at the question wording: does it say 'include all orders' or 'include all customers'?",
      targetConfirm: "Exactly! Since we want ALL Customers, this question is asking for either a LEFT JOIN or a RIGHT JOIN depending on where the Customers table is positioned. Let's look at the options and cross out the ones that can't work.",
      positionPrompt: "Look at the position of Customers in both Option C (FROM Customers LEFT JOIN Orders) and Option D (FROM Customers RIGHT JOIN Orders). Which side of the JOIN keyword is Customers written on?",
      wrongJoinRemediation: {
        wrongJoinName: "RIGHT JOIN",
        rightTableInWrongOption: "Orders",
        definitionQuestion: "Hold on! Let's check our definitions. What does a RIGHT JOIN return?",
        definitionOptions: [
          "All rows from the left table, and matching rows from the right table.",
          "All rows from the right table, and matching rows from the left table.",
          "Only matching rows from both tables."
        ],
        correctDefinitionIndex: 1,
        followUpText: "Right! In Option D (FROM Customers RIGHT JOIN Orders), Orders is on the right side. Picking RIGHT JOIN would return all Orders—not all Customers. Since Customers is on the left side, we need LEFT JOIN."
      },
      finalExplanation: "Option C (Customers LEFT JOIN Orders) keeps all rows from the left table (Customers) and attaches matching Orders."
    },
    {
      id: "g-3",
      type: "outer_self",
      stem: "Which SQL statement performs an outer self-join on the Employee table to list all employees and their managers, even if an employee does not have a manager?",
      options: [
        "SELECT * FROM Employee E INNER JOIN Employee M ON E.ManagerID = M.ID;",
        "SELECT * FROM Employee E RIGHT JOIN Department D ON E.DeptID = D.ID;",
        "SELECT * FROM Employee E LEFT JOIN Employee M ON E.ManagerID = M.ID;",
        "SELECT * FROM Employee E CROSS JOIN Employee M;"
      ],
      correctIndex: 2,
      eliminatedIndices: [0, 3],
      candidateIndices: [1, 2],
      wrongOptionNudge: "Look closely at the tables on the left and right of JOIN in Option B: FROM Employee E RIGHT JOIN Department D. Are Employee and Department the same table? Remember, a self-join must have the exact same table on both sides!",
      finalExplanation: "Option C uses LEFT JOIN (a valid MySQL outer join) AND joins the Employee table to itself using aliases E and M."
    }
  ],

  // =========================================================================
  // STAGE 03: 7 SCAFFOLDED PRACTICE QUESTIONS ("We Do")
  // Includes hintProfile so clicking "Walk Me Through This" turns it guided
  // =========================================================================
  practice: [
    {
      id: "p-1",
      type: "outer",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Course and Department to include all departments regardless of whether they offer any courses?",
      options: [
        "SELECT * FROM Course FULL JOIN Department ON Course.DeptID = Department.DeptID;",
        "SELECT * FROM Course INNER JOIN Department ON Course.DeptID = Department.DeptID;",
        "SELECT * FROM Course LEFT JOIN Department ON Course.DeptID = Department.DeptID;",
        "SELECT * FROM Course RIGHT JOIN Department ON Course.DeptID = Department.DeptID;"
      ],
      correctIndex: 3,
      eliminatedIndices: [0, 1],
      candidateIndices: [2, 3],
      tableChoices: ["Department", "Course"],
      targetTable: "Department",
      otherTable: "Course",
      targetPosition: "right",
      matchNudge: "If we only return matching records, departments with zero courses would disappear. Re-read: 'include all departments regardless of whether they offer any courses.'",
      targetNudge: "Which table does the prompt say to include ALL of—Course or Department?",
      positionPrompt: "In Options C and D (FROM Course ... Department), which side of the JOIN keyword is Department written on?",
      explanation: "We need ALL rows from Department. Because Department is written on the RIGHT side of the JOIN clause (FROM Course RIGHT JOIN Department), Option D is correct."
    },
    {
      id: "p-2",
      type: "outer",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Student and Club to include all students, even if they are not registered in any club?",
      options: [
        "SELECT * FROM Student LEFT JOIN Club ON Student.ClubID = Club.ClubID;",
        "SELECT * FROM Student RIGHT JOIN Club ON Student.ClubID = Club.ClubID;",
        "SELECT * FROM Student INNER JOIN Club ON Student.ClubID = Club.ClubID;",
        "SELECT * FROM Club LEFT JOIN Student ON Club.ClubID = Student.ClubID;"
      ],
      correctIndex: 0,
      eliminatedIndices: [2],
      candidateIndices: [0, 1, 3],
      tableChoices: ["Student", "Club"],
      targetTable: "Student",
      otherTable: "Club",
      targetPosition: "left",
      matchNudge: "The phrase 'even if they are not registered in any club' means we must keep unmatched students—not just matching records.",
      targetNudge: "Look at the prompt: we want ALL students, not all clubs.",
      positionPrompt: "In Option A, Student is on the left of LEFT JOIN. In Option D, Club is on the left of LEFT JOIN. Which side keeps all Student rows?",
      explanation: "Option A (Student LEFT JOIN Club) keeps all rows from the left table (Student). Option D would keep all Clubs instead."
    },
    {
      id: "p-3",
      type: "inner",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Patient and Appointment to return only patients who have a scheduled appointment?",
      options: [
        "SELECT * FROM Patient LEFT JOIN Appointment ON Patient.PatientID = Appointment.PatientID;",
        "SELECT * FROM Patient RIGHT JOIN Appointment ON Patient.PatientID = Appointment.PatientID;",
        "SELECT * FROM Patient INNER JOIN Appointment ON Patient.PatientID = Appointment.PatientID;",
        "SELECT * FROM Patient FULL JOIN Appointment ON Patient.PatientID = Appointment.PatientID;"
      ],
      correctIndex: 2,
      eliminatedIndices: [0, 1, 3],
      matchNudge: "Notice the word 'ONLY patients who have a scheduled appointment.' We do not want unmatched rows here.",
      explanation: "Because we only want matching records between Patient and Appointment, Option C (INNER JOIN) is the exact match."
    },
    {
      id: "p-4",
      type: "outer",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Author and Book to return all authors, including authors who have not yet published a book?",
      options: [
        "SELECT * FROM Book INNER JOIN Author ON Book.AuthorID = Author.AuthorID;",
        "SELECT * FROM Book LEFT JOIN Author ON Book.AuthorID = Author.AuthorID;",
        "SELECT * FROM Author RIGHT JOIN Book ON Author.AuthorID = Author.AuthorID;",
        "SELECT * FROM Book RIGHT JOIN Author ON Book.AuthorID = Author.AuthorID;"
      ],
      correctIndex: 3,
      eliminatedIndices: [0],
      candidateIndices: [1, 2, 3],
      tableChoices: ["Author", "Book"],
      targetTable: "Author",
      otherTable: "Book",
      targetPosition: "right",
      matchNudge: "'Including authors who have not yet published a book' tells us we need unmatched rows from Author.",
      targetNudge: "We want to see ALL rows from Author, even without a matching Book.",
      positionPrompt: "Watch out for the table flip! Look at where Author sits in Option B (right of LEFT JOIN), Option C (left of RIGHT JOIN), and Option D (right of RIGHT JOIN).",
      explanation: "Option D (Book RIGHT JOIN Author) places Author on the right side and uses RIGHT JOIN to keep all authors. Option B and C both keep all Books instead!"
    },
    {
      id: "p-5",
      type: "outer",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Project and Employee to list all employees, regardless of whether they are currently assigned to a project?",
      options: [
        "SELECT * FROM Project LEFT JOIN Employee ON Project.EmpID = Employee.EmpID;",
        "SELECT * FROM Employee LEFT JOIN Project ON Employee.EmpID = Project.EmpID;",
        "SELECT * FROM Employee RIGHT JOIN Project ON Employee.EmpID = Project.EmpID;",
        "SELECT * FROM Project INNER JOIN Employee ON Project.EmpID = Employee.EmpID;"
      ],
      correctIndex: 1,
      eliminatedIndices: [3],
      candidateIndices: [0, 1, 2],
      tableChoices: ["Employee", "Project"],
      targetTable: "Employee",
      otherTable: "Project",
      targetPosition: "left",
      matchNudge: "'Regardless of whether they are currently assigned' means we need unmatched employees, not just matches.",
      targetNudge: "The prompt asks to list ALL employees—even though Project is mentioned first in the sentence.",
      positionPrompt: "Check where Employee is placed in Options A, B, and C. Which option matches Employee's position with its join direction?",
      explanation: "Option B (Employee LEFT JOIN Project) puts Employee on the left side and uses LEFT JOIN to preserve all employees."
    },
    {
      id: "p-6",
      type: "inner",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Product and Supplier to list only products that have an assigned supplier?",
      options: [
        "SELECT * FROM Product FULL JOIN Supplier ON Product.SupplierID = Supplier.SupplierID;",
        "SELECT * FROM Product LEFT JOIN Supplier ON Product.SupplierID = Supplier.SupplierID;",
        "SELECT * FROM Product RIGHT JOIN Supplier ON Product.SupplierID = Supplier.SupplierID;",
        "SELECT * FROM Product INNER JOIN Supplier ON Product.SupplierID = Supplier.SupplierID;"
      ],
      correctIndex: 3,
      eliminatedIndices: [0, 1, 2],
      matchNudge: "The keyword 'ONLY products that have an assigned supplier' means both sides must match.",
      explanation: "Option D uses INNER JOIN to return only products that match a valid supplier."
    },
    {
      id: "p-7",
      type: "outer_self",
      showRoadmap: false,
      stem: "Which SQL statement performs an outer self-join on the Category table to include all categories and their parent categories?",
      options: [
        "SELECT * FROM Category C1 INNER JOIN Category C2 ON C1.ParentID = C2.CategoryID;",
        "SELECT * FROM Category C1 LEFT JOIN Product P ON C1.CategoryID = P.CategoryID;",
        "SELECT * FROM Category C1 RIGHT JOIN Category C2 ON C1.ParentID = C2.CategoryID;",
        "SELECT * FROM Category C1 CROSS JOIN Category C2;"
      ],
      correctIndex: 2,
      eliminatedIndices: [0, 3],
      candidateIndices: [1, 2],
      wrongOptionNudge: "Option B is an outer join (LEFT JOIN), but it joins Category to Product—two different tables! A self-join must join Category to itself.",
      explanation: "Option C uses RIGHT JOIN (a valid MySQL outer join) and joins Category to itself using aliases C1 and C2."
    }
  ],

  // =========================================================================
  // STAGE 04: 5 SOLO MASTERY QUESTIONS ("You Do" — Need at least 3/5 to pass)
  // Roadmap available on Q1-Q4; hidden on Q5 (Outer Self-Join)
  // =========================================================================
  mastery: [
    {
      id: "m-1",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Flight and Airline to include all airlines, regardless of whether they currently have scheduled flights?",
      options: [
        "SELECT * FROM Flight LEFT JOIN Airline ON Flight.AirlineID = Airline.AirlineID;",
        "SELECT * FROM Airline RIGHT JOIN Flight ON Airline.AirlineID = Flight.AirlineID;",
        "SELECT * FROM Airline LEFT JOIN Flight ON Airline.AirlineID = Flight.AirlineID;",
        "SELECT * FROM Airline INNER JOIN Flight ON Airline.AirlineID = Flight.AirlineID;"
      ],
      correctIndex: 2,
      explanation: "We want ALL Airline rows. In Option C, Airline is on the left side of LEFT JOIN, which preserves every airline."
    },
    {
      id: "m-2",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Invoice and Payment to return only invoices that have a recorded payment?",
      options: [
        "SELECT * FROM Invoice INNER JOIN Payment ON Invoice.InvoiceID = Payment.InvoiceID;",
        "SELECT * FROM Invoice LEFT JOIN Payment ON Invoice.InvoiceID = Payment.InvoiceID;",
        "SELECT * FROM Invoice RIGHT JOIN Payment ON Invoice.InvoiceID = Payment.InvoiceID;",
        "SELECT * FROM Invoice FULL JOIN Payment ON Invoice.InvoiceID = Payment.InvoiceID;"
      ],
      correctIndex: 0,
      explanation: "Returning ONLY invoices with a recorded payment requires matching records from both tables—an INNER JOIN (Option A)."
    },
    {
      id: "m-3",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Enrollment and Student to include all students, regardless of whether they are enrolled in a class?",
      options: [
        "SELECT * FROM Enrollment LEFT JOIN Student ON Enrollment.StudentID = Student.StudentID;",
        "SELECT * FROM Student RIGHT JOIN Enrollment ON Student.StudentID = Enrollment.StudentID;",
        "SELECT * FROM Enrollment RIGHT JOIN Student ON Enrollment.StudentID = Student.StudentID;",
        "SELECT * FROM Enrollment INNER JOIN Student ON Enrollment.StudentID = Student.StudentID;"
      ],
      correctIndex: 2,
      explanation: "We need ALL rows from Student. In Option C (Enrollment RIGHT JOIN Student), Student is on the right side of RIGHT JOIN."
    },
    {
      id: "m-4",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Property and Agent to return all properties, even if a property has not yet been assigned to an agent?",
      options: [
        "SELECT * FROM Agent LEFT JOIN Property ON Agent.AgentID = Property.AgentID;",
        "SELECT * FROM Property RIGHT JOIN Agent ON Property.AgentID = Agent.AgentID;",
        "SELECT * FROM Property LEFT JOIN Agent ON Property.AgentID = Agent.AgentID;",
        "SELECT * FROM Property FULL JOIN Agent ON Property.AgentID = Agent.AgentID;"
      ],
      correctIndex: 2,
      explanation: "We want ALL Property rows. Option C places Property on the left side of LEFT JOIN."
    },
    {
      id: "m-5",
      showRoadmap: false,
      stem: "Which SQL statement performs an outer self-join on the Course table to list courses and their prerequisite courses?",
      options: [
        "SELECT * FROM Course C1 INNER JOIN Course C2 ON C1.PrereqID = C2.CourseID;",
        "SELECT * FROM Course C1 LEFT JOIN Department D ON C1.DeptID = D.DeptID;",
        "SELECT * FROM Course C1 LEFT JOIN Course C2 ON C1.PrereqID = C2.CourseID;",
        "SELECT * FROM Course C1 FULL JOIN Course C2 ON C1.PrereqID = C2.CourseID;"
      ],
      correctIndex: 2,
      explanation: "Option C uses LEFT JOIN (a MySQL-supported outer join) and joins Course to itself using aliases C1 and C2. (FULL JOIN in Option D is not supported in MySQL.)"
    }
  ]
};