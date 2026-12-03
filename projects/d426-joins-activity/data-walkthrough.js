// data-walkthrough.js
// Stages 03 (Guided with Visual Tables), 04 (Practice with Socratic Feedback), and 05 (10-Question Mastery)

const WALKTHROUGH_DATA = {
  // =========================================================================
  // STAGE 03: 3 GUIDED WALKTHROUGHS (With Visual Reference Tables)
  // =========================================================================
  guided: [
    {
      id: "g-1",
      type: "inner",
      stem: "Which SQL statement performs a join between Employee and Department to return only employees who are assigned to a valid department?",
      tables: [
        {
          name: "Employee",
          columns: ["EmpID (PK)", "EmpName", "DeptID (FK)"],
          rows: [
            ["1", "Maya", "10"],
            ["2", "Devon", "NULL"]
          ]
        },
        {
          name: "Department",
          columns: ["DeptID (PK)", "DeptName"],
          rows: [
            ["10", "Analytics"],
            ["20", "Operations"]
          ]
        }
      ],
      options: [
        "SELECT * FROM Employee FULL JOIN Department ON Employee.DeptID = Department.DeptID;",
        "SELECT * FROM Employee INNER JOIN Department ON Employee.DeptID = Department.DeptID;",
        "SELECT * FROM Employee LEFT JOIN Department ON Employee.DeptID = Department.DeptID;",
        "SELECT * FROM Employee RIGHT JOIN Department ON Employee.DeptID = Department.DeptID;"
      ],
      correctIndex: 1,
      eliminatedIndices: [0, 2, 3],
      matchNudge: "Look at Devon in the Employee table (DeptID is NULL). If we return ALL records from Employee, Devon would be included even though he has no valid department. Does the question ask for all employees, or ONLY employees assigned to a valid department?",
      matchConfirm: "Spot on! We only want records that match in both tables (like Maya in Analytics).",
      joinTypeConfirm: "Correct! Matching records only always maps to an INNER JOIN.",
      finalExplanation: "Option B uses INNER JOIN to return only rows where Employee.DeptID matches a valid Department.DeptID."
    },
    {
      id: "g-2",
      type: "outer",
      stem: "Which SQL statement performs a join between Orders and Customers to include all customers regardless of whether they have placed orders?",
      tables: [
        {
          name: "Customers",
          columns: ["CustomerID (PK)", "CustomerName"],
          rows: [
            ["101", "Alice"],
            ["102", "Marcus"]
          ]
        },
        {
          name: "Orders",
          columns: ["OrderID (PK)", "CustomerID (FK)"],
          rows: [
            ["5001", "101"],
            ["5002", "NULL"]
          ]
        }
      ],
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
      targetPosition: "left",
      matchNudge: "Look at Marcus in the Customers table. He has no matching row in Orders. If we only return matching records, Marcus would disappear! Look closely at the phrase 'regardless of whether they have placed orders.'",
      matchConfirm: "Correct! 'Regardless of whether they have placed orders' tells us we need unmatched rows from one specific table.",
      targetNudge: "Look back at the question wording: does it say 'include all orders' or 'include all customers'?",
      targetConfirm: "Exactly! Since we want ALL Customers, this question requires either a LEFT JOIN or a RIGHT JOIN depending on where the Customers table is positioned.",
      positionPrompt: "Look at the two remaining options below (Option C and Option D). Which side of the JOIN keyword is the Customers table written on in both options?",
      positionConfirm: "Right! Customers is written on the LEFT side of JOIN in both Option C and Option D.",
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
        followUpText: "Right! In Option D (FROM Customers RIGHT JOIN Orders), Orders is on the right side. Picking RIGHT JOIN would return all Orders instead of all Customers. Since Customers is on the left side, we need LEFT JOIN."
      },
      finalExplanation: "Option C (Customers LEFT JOIN Orders) keeps all rows from the left table (Customers) and attaches matching Orders."
    },
    {
      id: "g-3",
      type: "outer_self",
      stem: "Which SQL statement performs an outer self-join on the Employee table to list all employees and their managers, even if an employee does not have a manager?",
      tables: [
        {
          name: "Employee",
          columns: ["ID (PK)", "EmpName", "ManagerID (FK)"],
          rows: [
            ["1", "Elena (CEO)", "NULL"],
            ["2", "Jordan", "1"],
            ["3", "Sam", "1"]
          ]
        }
      ],
      options: [
        "SELECT * FROM Employee E INNER JOIN Employee M ON E.ManagerID = M.ID;",
        "SELECT * FROM Employee E RIGHT JOIN Department D ON E.DeptID = D.ID;",
        "SELECT * FROM Employee E LEFT JOIN Employee M ON E.ManagerID = M.ID;",
        "SELECT * FROM Employee E CROSS JOIN Employee M;"
      ],
      correctIndex: 2,
      eliminatedIndices: [0, 3],
      candidateIndices: [1, 2],
      wrongOptionNudge: "Look closely at the tables on the left and right of JOIN in Option B: FROM Employee E RIGHT JOIN Department D. Are Employee and Department the same table? A self-join must have the exact same table on both sides!",
      finalExplanation: "Option C uses LEFT JOIN (a valid MySQL outer join) AND joins the Employee table to itself using aliases E and M."
    }
  ],

  // =========================================================================
  // STAGE 04: 7 SCAFFOLDED PRACTICE QUESTIONS (With Socratic Wrong-Answer Nudges)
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
      targetNudge: "Which table does the prompt say to include ALL of: Course or Department?",
      positionPrompt: "In Options C and D (FROM Course ... Department), which side of the JOIN keyword is Department written on?",
      positionConfirm: "Correct! Department is written on the RIGHT side of JOIN.",
      socraticWrongHints: {
        0: "Does MySQL directly support the FULL JOIN keyword? Check your definitions and try another option.",
        1: "You selected INNER JOIN, which returns only matching rows. Would that include departments that do not offer any courses?",
        2: "You selected LEFT JOIN. In 'FROM Course LEFT JOIN Department', which table is on the left? Picking LEFT JOIN keeps all Courses, not all Departments!"
      },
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
      matchNudge: "The phrase 'even if they are not registered in any club' means we must keep unmatched students, not just matching records.",
      targetNudge: "Look at the prompt: we want ALL students, not all clubs.",
      positionPrompt: "In Option A (Student LEFT JOIN Club), which side of the JOIN keyword is Student written on?",
      positionConfirm: "Right! Student is on the LEFT side in Option A.",
      socraticWrongHints: {
        1: "You picked RIGHT JOIN in 'FROM Student RIGHT JOIN Club'. Which table is on the right side there? That query would return all Clubs, not all Students.",
        2: "You picked INNER JOIN, which only returns matching rows. Would students who are not registered in any club appear in an INNER JOIN?",
        3: "Look closely at the table order in Option D: 'FROM Club LEFT JOIN Student'. Because Club is on the left, LEFT JOIN returns all Clubs instead of all Students!"
      },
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
      socraticWrongHints: {
        0: "You picked LEFT JOIN. That would return ALL patients, including patients with no appointment. Does the question ask for all patients or ONLY patients with an appointment?",
        1: "You picked RIGHT JOIN. That would include unmatched appointments. Re-read the stem: we only want matching records in both tables.",
        3: "FULL JOIN is not supported in MySQL and returns unmatched rows from both tables. Which join returns matching rows only?"
      },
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
      positionPrompt: "In Option D (FROM Book RIGHT JOIN Author), which side of the JOIN keyword is Author written on?",
      positionConfirm: "Correct! Author is on the RIGHT side in Option D.",
      socraticWrongHints: {
        0: "INNER JOIN only returns authors who HAVE published a book. What about authors who have not yet published one?",
        1: "Look at the left table in Option B: 'FROM Book LEFT JOIN Author'. That returns all Books, not all Authors!",
        2: "Look at the right table in Option C: 'FROM Author RIGHT JOIN Book'. Because Book is on the right, RIGHT JOIN returns all Books instead of all Authors!"
      },
      explanation: "Option D (Book RIGHT JOIN Author) places Author on the right side and uses RIGHT JOIN to keep all authors. Options B and C both keep all Books instead."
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
      targetNudge: "The prompt asks to list ALL employees, even though Project is mentioned first in the sentence.",
      positionPrompt: "In Option B (FROM Employee LEFT JOIN Project), which side of the JOIN keyword is Employee written on?",
      positionConfirm: "Correct! Employee is on the LEFT side in Option B.",
      socraticWrongHints: {
        0: "Look at the left table in Option A: 'FROM Project LEFT JOIN Employee'. That keeps all Projects, not all Employees.",
        2: "Look at the right table in Option C: 'FROM Employee RIGHT JOIN Project'. That keeps all Projects instead of all Employees.",
        3: "INNER JOIN only returns employees who ARE assigned to a project. Would unassigned employees show up?"
      },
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
      socraticWrongHints: {
        0: "FULL JOIN is not supported in MySQL and includes unmatched rows. Which join returns matching rows only?",
        1: "LEFT JOIN would include products that do NOT have a supplier. Look at the word 'only' in the question.",
        2: "RIGHT JOIN would include suppliers that have no products. Which join returns matching records only?"
      },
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
      wrongOptionNudge: "Option B is an outer join (LEFT JOIN), but it joins Category to Product (two different tables). A self-join must join Category to itself.",
      socraticWrongHints: {
        0: "Option A is a self-join, but is INNER JOIN an outer join? Look at the prompt: it asks for an OUTER self-join.",
        1: "Option B uses LEFT JOIN (an outer join), but look at the two tables: Category and Product. Is that a self-join?",
        3: "CROSS JOIN creates a Cartesian product and is not an outer join. Which MySQL keywords are outer joins?"
      },
      explanation: "Option C uses RIGHT JOIN (a valid MySQL outer join) and joins Category to itself using aliases C1 and C2."
    }
  ],

  // =========================================================================
  // STAGE 05: 10-QUESTION SOLO MASTERY BANK (Randomized Options, 3-Miss Stop)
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
      explanation: "We want ALL Airline rows. Placing Airline on the left side of LEFT JOIN preserves every airline, even those without scheduled flights."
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
      explanation: "Returning ONLY invoices with a recorded payment requires matching records from both tables, which is an INNER JOIN."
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
      explanation: "We need ALL rows from Student. In Enrollment RIGHT JOIN Student, Student is on the right side of RIGHT JOIN."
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
      explanation: "We want ALL Property rows. Property LEFT JOIN Agent places Property on the left side of LEFT JOIN."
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
      explanation: "Course C1 LEFT JOIN Course C2 uses a MySQL-supported outer join (LEFT JOIN) and joins Course to itself using aliases C1 and C2. FULL JOIN is not supported in MySQL."
    },
    {
      id: "m-6",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Review and Restaurant to include all restaurants, regardless of whether they have received any reviews?",
      options: [
        "SELECT * FROM Review LEFT JOIN Restaurant ON Review.RestID = Restaurant.RestID;",
        "SELECT * FROM Review RIGHT JOIN Restaurant ON Review.RestID = Restaurant.RestID;",
        "SELECT * FROM Restaurant RIGHT JOIN Review ON Restaurant.RestID = Review.RestID;",
        "SELECT * FROM Review INNER JOIN Restaurant ON Review.RestID = Restaurant.RestID;"
      ],
      correctIndex: 1,
      explanation: "We want ALL Restaurant rows. In Review RIGHT JOIN Restaurant, Restaurant is on the right side of RIGHT JOIN."
    },
    {
      id: "m-7",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Member and Workout to list all members, even if they have not logged a workout yet?",
      options: [
        "SELECT * FROM Member LEFT JOIN Workout ON Member.MemberID = Workout.MemberID;",
        "SELECT * FROM Member RIGHT JOIN Workout ON Member.MemberID = Workout.MemberID;",
        "SELECT * FROM Workout LEFT JOIN Member ON Workout.MemberID = Member.MemberID;",
        "SELECT * FROM Member INNER JOIN Workout ON Member.MemberID = Workout.MemberID;"
      ],
      correctIndex: 0,
      explanation: "We want ALL Member rows. Member LEFT JOIN Workout keeps every member from the left table and attaches matching workouts."
    },
    {
      id: "m-8",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Ticket and Event to return only tickets that are linked to a valid scheduled event?",
      options: [
        "SELECT * FROM Ticket LEFT JOIN Event ON Ticket.EventID = Event.EventID;",
        "SELECT * FROM Ticket RIGHT JOIN Event ON Ticket.EventID = Event.EventID;",
        "SELECT * FROM Ticket FULL JOIN Event ON Ticket.EventID = Event.EventID;",
        "SELECT * FROM Ticket INNER JOIN Event ON Ticket.EventID = Event.EventID;"
      ],
      correctIndex: 3,
      explanation: "Returning ONLY tickets linked to a valid event requires matching records in both tables, which is an INNER JOIN."
    },
    {
      id: "m-9",
      showRoadmap: true,
      stem: "Which SQL statement performs a join between Shipment and Warehouse to include all warehouses, even if no shipments have left a warehouse yet?",
      options: [
        "SELECT * FROM Shipment LEFT JOIN Warehouse ON Shipment.WarehouseID = Warehouse.WarehouseID;",
        "SELECT * FROM Warehouse RIGHT JOIN Shipment ON Warehouse.WarehouseID = Shipment.WarehouseID;",
        "SELECT * FROM Shipment RIGHT JOIN Warehouse ON Shipment.WarehouseID = Warehouse.WarehouseID;",
        "SELECT * FROM Shipment INNER JOIN Warehouse ON Shipment.WarehouseID = Warehouse.WarehouseID;"
      ],
      correctIndex: 2,
      explanation: "We want ALL Warehouse rows. Shipment RIGHT JOIN Warehouse places Warehouse on the right side of RIGHT JOIN."
    },
    {
      id: "m-10",
      showRoadmap: false,
      stem: "Which SQL statement performs an outer self-join on the Account table to list all accounts and the account that referred them?",
      options: [
        "SELECT * FROM Account A1 INNER JOIN Account A2 ON A1.ReferrerID = A2.AccountID;",
        "SELECT * FROM Account A1 RIGHT JOIN Account A2 ON A1.ReferrerID = A2.AccountID;",
        "SELECT * FROM Account A1 RIGHT JOIN Billing B ON A1.AccountID = B.AccountID;",
        "SELECT * FROM Account A1 CROSS JOIN Account A2;"
      ],
      correctIndex: 1,
      explanation: "Account A1 RIGHT JOIN Account A2 uses a valid MySQL outer join (RIGHT JOIN) and joins the Account table to itself using aliases A1 and A2."
    }
  ]
};