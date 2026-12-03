// data-definitions.js
// Stage 01: 14 Foundational Definition MCQs + Mandatory Visual Table Capstone

const DEFINITION_QUESTIONS = [
  {
    id: "def-1",
    prompt: "What is an OUTER JOIN?",
    options: [
      "A join that returns only the rows that have matching values in both tables.",
      "A join that returns matching rows and unmatched rows from one or both tables.",
      "A join that combines a table with itself to compare hierarchical data.",
      "A join that multiplies every row of the first table with every row of the second table."
    ],
    correctAnswer: "A join that returns matching rows and unmatched rows from one or both tables."
  },
  {
    id: "def-2",
    prompt: "By definition, what does a LEFT JOIN return?",
    options: [
      "Only the unmatched rows from the left table.",
      "All rows from the right table, and only matching rows from the left table.",
      "All rows from the left table, and matching rows from the right table.",
      "Only rows where both the left and right tables have identical primary keys."
    ],
    correctAnswer: "All rows from the left table, and matching rows from the right table."
  },
  {
    id: "def-3",
    prompt: "By definition, what does a RIGHT JOIN return?",
    options: [
      "All rows from the right table, and matching rows from the left table.",
      "All rows from the left table, and matching rows from the right table.",
      "Only the unmatched rows from the right table.",
      "All rows from both tables regardless of whether they match."
    ],
    correctAnswer: "All rows from the right table, and matching rows from the left table."
  },
  {
    id: "def-4",
    prompt: "By definition, what does a FULL JOIN return?",
    options: [
      "Only rows that have matching values in both the left and right tables.",
      "Every possible combination of rows between the two tables without an ON clause.",
      "All left and right table rows, regardless of match.",
      "Only the rows that contain NULL values in both tables."
    ],
    correctAnswer: "All left and right table rows, regardless of match."
  },
  {
    id: "def-5",
    prompt: "What is the key difference between an INNER JOIN and a FULL JOIN?",
    options: [
      "An INNER JOIN includes NULL values, while a FULL JOIN excludes all NULL values.",
      "An INNER JOIN returns only matching rows between both tables, whereas a FULL JOIN returns matching rows and all unmatched rows from both tables.",
      "An INNER JOIN can only join two tables, while a FULL JOIN can join three or more tables.",
      "An INNER JOIN requires an ON clause, while a FULL JOIN does not use an ON clause."
    ],
    correctAnswer: "An INNER JOIN returns only matching rows between both tables, whereas a FULL JOIN returns matching rows and all unmatched rows from both tables."
  },
  {
    id: "def-6",
    prompt: "Which standard join keyword is NOT directly supported in MySQL?",
    options: [
      "LEFT JOIN",
      "RIGHT JOIN",
      "CROSS JOIN",
      "FULL JOIN"
    ],
    correctAnswer: "FULL JOIN"
  },
  {
    id: "def-7",
    prompt: "What is a SELF JOIN?",
    options: [
      "A join that automatically matches columns with the same name without an ON clause.",
      "A join in which a single table is joined to itself using table aliases to compare rows within that same table.",
      "A join that only returns rows from a single table without any NULL values.",
      "A join that duplicates a table into a new temporary database."
    ],
    correctAnswer: "A join in which a single table is joined to itself using table aliases to compare rows within that same table."
  },
  {
    id: "def-8",
    prompt: "What is a CROSS JOIN?",
    options: [
      "A join that swaps the left and right tables automatically.",
      "A join that compares columns using < or > instead of =.",
      "A join that combines every row from the first table with every row from the second table, creating a Cartesian product without requiring an ON condition.",
      "A join that returns only rows that do not match between two tables."
    ],
    correctAnswer: "A join that combines every row from the first table with every row from the second table, creating a Cartesian product without requiring an ON condition."
  },
  {
    id: "def-9",
    prompt: "What is an EQUIJOIN?",
    options: [
      "A join that compares columns from two tables using only the equality operator (=).",
      "A join that only works when both tables have the exact same number of rows.",
      "A join that compares columns using operators like <, >, or BETWEEN.",
      "A join that returns an equal number of unmatched rows from both tables."
    ],
    correctAnswer: "A join that compares columns from two tables using only the equality operator (=)."
  },
  {
    id: "def-10",
    prompt: "What is a NON-EQUIJOIN?",
    options: [
      "A join that fails to execute because the data types do not match.",
      "A join that compares columns using comparison operators other than =, such as <, >, <=, >=, or !=.",
      "A join that returns only unmatched NULL records.",
      "A join that does not use a primary key or foreign key."
    ],
    correctAnswer: "A join that compares columns using comparison operators other than =, such as <, >, <=, >=, or !=."
  },
  {
    id: "def-11",
    prompt: "What is the primary purpose of the ON condition in a join?",
    options: [
      "To filter out rows after the tables have already been joined, just like a WHERE clause.",
      "To choose which columns will be displayed in the final SELECT output.",
      "To specify the matching rule that tells SQL how rows from the two tables relate.",
      "To sort the joined tables in alphabetical or numerical order."
    ],
    correctAnswer: "To specify the matching rule that tells SQL how rows from the two tables relate."
  },
  {
    id: "def-12",
    prompt: "Look at the complete SQL query below. Which table is the LEFT table?",
    sqlSnippet: "SELECT Employee.Name, Department.DeptName\nFROM Department\nRIGHT JOIN Employee\nON Department.DeptID = Employee.DeptID;",
    options: [
      "Employee",
      "Department",
      "Whichever table has the Primary Key",
      "Employee.Name, because it is listed first in the SELECT clause"
    ],
    correctAnswer: "Department"
  },
  {
    id: "def-13",
    prompt: "Look at the complete SQL query below. Which table is the RIGHT table?",
    sqlSnippet: "SELECT Customers.CustomerName, Orders.OrderDate\nFROM Orders\nLEFT JOIN Customers\nON Orders.CustomerID = Customers.CustomerID;",
    options: [
      "Orders",
      "Customers",
      "Neither, because LEFT JOIN only uses a left table",
      "Orders.OrderDate, because it is listed second in the SELECT clause"
    ],
    correctAnswer: "Customers"
  },
  {
    id: "def-14",
    prompt: "In a SQL query that joins two tables, what determines the left-to-right order of the columns displayed in the final result table?",
    options: [
      "Which table is written on the left vs. right of the JOIN keyword.",
      "Whether you use a LEFT JOIN or a RIGHT JOIN.",
      "The order in which the columns are listed in the SELECT clause.",
      "The order of the columns in the ON condition."
    ],
    correctAnswer: "The order in which the columns are listed in the SELECT clause."
  }
];

// Question 15: Mandatory Visual Table Fill-in-the-Blank Capstone
const CAPSTONE_QUESTION = {
  id: "def-capstone",
  title: "Final Foundation Check: Visual Table Application",
  prompt: "Look at the Customers and Orders tables below. We want a query that returns ALL customers (even if they haven't placed an order) along with their matching order details. Complete the three blanks in the query:",
  tables: [
    {
      name: "Customers",
      columns: ["CustomerID (PK)", "CustomerName", "City"],
      rows: [
        ["101", "Alice", "Atlanta"],
        ["102", "Marcus", "Chicago"]
      ]
    },
    {
      name: "Orders",
      columns: ["OrderID (PK)", "OrderDate", "CustomerID (FK)"],
      rows: [
        ["5001", "2026-10-01", "101"],
        ["5002", "2026-10-05", "NULL"]
      ]
    }
  ],
  joinOptions: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"],
  expectedJoin: "LEFT JOIN",
  expectedColumns: ["customers.customerid", "orders.customerid"] // Order-agnostic validation in app.js
};