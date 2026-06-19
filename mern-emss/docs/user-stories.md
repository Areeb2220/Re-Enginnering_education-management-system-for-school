# User Stories - School Management System

This document outlines the user stories and Gherkin-style acceptance criteria for the primary features of the School Management System: Dashboard, Students, Teachers, and Results.

---

## 1. Dashboard User Stories

### Story: Dashboard Operations Overview
**As an** administrator  
**I want to** view a consolidated metrics dashboard on login  
**So that** I can monitor the school's high-level stats at a glance.

#### Acceptance Criteria:
```gherkin
Scenario: Viewing high-level school operations
  Given the administrator is logged into the application
  When they navigate to the Dashboard Page "/"
  Then they should see the welcome message "Welcome back, admin"
  And they should see the subtitle "Real-time overview of school operations"
  And they should see the stats metric card for "Total Students"
  And they should see the stats metric card for "Active Teachers"
```

---

## 2. Students Directory User Stories

### Story: Student Admission and Parent Association (Happy Path)
**As an** admissions officer  
**I want to** register a new student and associate them with a new parent  
**So that** the student is enrolled and contact details are established.

#### Acceptance Criteria:
```gherkin
Scenario: Enrolling a new student with a new parent
  Given the user is on the Students Page "/students"
  When they click the "Add Student" button
  And they enter the student's first name, last name, unique roll number, DOB, gender, class, section, shift, community, and emergency contact details
  And they toggle the parent option to "Create New Parent"
  And they enter the parent's full name, phone number, unique email, login username, and password
  And they click the submit button
  Then the student admission modal should close
  And the student should appear in the directory table with their unique roll number
```

### Story: Updating Student Details
**As an** administrator  
**I want to** edit an existing student's personal information  
**So that** records remain up to date.

#### Acceptance Criteria:
```gherkin
Scenario: Updating student first name
  Given the user is on the Students Page "/students"
  And a student with a unique roll number is present in the table
  When they click the "Edit" button for that student
  And they wait for the form to populate with the current student's name
  And they change the first name to a new value
  And they click the submit button
  Then the modal should close
  And the student's name should show the updated value in the directory table
```

### Story: Removing a Student Record
**As an** administrator  
**I want to** delete a student's profile  
**So that** inactive or incorrect student records are removed.

#### Acceptance Criteria:
```gherkin
Scenario: Deleting a student profile
  Given the user is on the Students Page "/students"
  And a student with a unique roll number is present in the table
  When they click the "Delete" button for that student
  And they confirm the deletion prompt dialog
  Then the student's record should be removed from the directory table
```

---

## 3. Teachers Directory User Stories

### Story: Teacher Profile Management
**As a** school HR manager  
**I want to** add and edit teacher profiles  
**So that** the faculty list is properly maintained.

#### Acceptance Criteria:
```gherkin
Scenario: Creating and editing a teacher profile
  Given the user is on the Teachers Page "/teachers"
  When they click "Add teacher"
  And they fill in the basic details, username, email, emergency contact, and subject
  And they submit the form
  Then the teacher's card should be visible in the grid displaying their name and subject
  When they click "Edit" on the teacher's card
  And they change their teaching subject
  And they submit the form
  Then the updated teaching subject should be displayed on the card
```

---

## 4. Results Manager User Stories

### Story: Student GPA Calculations
**As an** academic controller  
**I want to** input exam marks for a student  
**So that** their GPA is computed and their result is stored.

#### Acceptance Criteria:
```gherkin
Scenario: Calculating and recording student grades
  Given the user is on the Results Page "/results"
  When they click "New GPA Calculation"
  And they select the student, term, and fill in the scores for all subjects
  And they submit the GPA calculation form
  Then a new row should appear in the results table for the student showing their name, computed GPA grade (e.g. "A+"), and pass status
```
