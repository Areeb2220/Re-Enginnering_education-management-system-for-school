import { test, expect } from '@playwright/test';
import { getUniqueId, getUniqueEmail } from './helpers/test-utils';
import { DashboardPage } from './pages/DashboardPage';
import { StudentsPage } from './pages/StudentsPage';
import { TeachersPage } from './pages/TeachersPage';
import { ResultsPage } from './pages/ResultsPage';

test.describe('School Management System - E2E POM Suite', () => {

  test.beforeEach(async ({ page }) => {
    page.on('console', msg => {
      console.log(`BROWSER CONSOLE [${msg.type()}]: ${msg.text()}`);
    });
    page.on('pageerror', err => {
      console.error(`BROWSER ERROR: ${err.message}`);
    });
    // Navigate to the base URL before each test
    await page.goto('/');
  });

  test('Dashboard loads with accurate branding and statistics links', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.verifyWelcomeMessage();
    await dashboardPage.verifyMetricCards();
  });

  test('Student CRUD Happy Path & Form Validations', async ({ page }) => {
    const studentsPage = new StudentsPage(page);
    const studentId = getUniqueId();
    const studentEmail = getUniqueEmail('student');

    // 1. Navigate to Students page
    await studentsPage.navigate('/students');
    await studentsPage.verifyHeading();

    // 2. Form Validation: Open modal and attempt to submit empty form
    await studentsPage.clickAddStudent();
    await studentsPage.verifyFormModalVisible();
    await studentsPage.clickSubmit();

    // Verify modal remains open
    await studentsPage.verifyFormModalVisible();

    // 3. Fill out student details (Happy Path)
    await studentsPage.fillStudentDetails({
      firstName: 'Ahmad',
      lastName: 'Ali',
      legacyId: studentId,
      dob: '2015-05-12',
      gender: 'Male',
      grade: '9',
      section: 'A',
      shift: 'Morning (7:00 AM - 1:00 PM)',
      community: 'General',
      discount: '10'
    });

    // Fill emergency contact details
    await studentsPage.fillEmergencyContact({
      name: 'Father Ali',
      relationship: 'Father',
      phone: '987-654-3210'
    });

    // Toggle to Create New Parent
    await studentsPage.createNewParent({
      firstName: 'Muhammad',
      lastName: 'Ali',
      relationship: 'Father',
      phone: '123-456-7890',
      email: studentEmail,
      username: `parent_${studentId}`,
      password: 'password123',
      primaryAddress: '123 School Road, City'
    });

    // Save
    await studentsPage.clickSubmit();

    // 4. Read: Verify student is added to directory
    await studentsPage.verifyStudentInList(studentId, 'Ahmad Ali');

    // 5. Update student details (Use force: true to bypass hover overlay limits)
    await studentsPage.clickEditStudent(studentId);
    await studentsPage.waitForFirstNameValue('Ahmad');
    await studentsPage.fillInput('input[name="firstName"]', 'Ahmad Edited');
    await studentsPage.clickSubmit();

    // Verify update
    await studentsPage.verifyStudentInList(studentId, 'Ahmad Edited Ali');

    // 6. Delete student profile
    await studentsPage.clickDeleteStudent(studentId);

    // Verify deleted
    await studentsPage.verifyStudentNotInList(studentId);
  });

  test('Teacher CRUD Happy Path & Cancel Validation', async ({ page }) => {
    const teachersPage = new TeachersPage(page);
    const teacherEmail = getUniqueEmail('teacher');

    // 1. Navigate to Staff Directory
    await teachersPage.navigate('/teachers');
    await teachersPage.verifyHeading();

    // 2. Cancel Edge Case: Open modal, fill some details, click Cancel
    await teachersPage.clickAddTeacher();
    await teachersPage.fillInput('input[name="firstName"]', 'Sania');
    await teachersPage.clickCancel();
    
    // Verify modal is closed and teacher not created
    await teachersPage.verifyBasicInfoModalVisible(false);
    await teachersPage.verifyTeacherCardNotVisible(teacherEmail);

    // 3. Create Teacher
    await teachersPage.clickAddTeacher();
    await teachersPage.fillTeacherDetails({
      firstName: 'Sania',
      lastName: 'Mirza',
      dob: '1990-11-15',
      gender: 'Female',
      religion: 'Islam',
      bloodGroup: 'O+',
      teachingSubject: 'Science',
      username: `teacher_${Date.now()}`,
      email: teacherEmail,
      password: 'password123'
    });

    await teachersPage.fillEmergencyContact({
      name: 'Emergency Contact',
      relationship: 'Spouse',
      phone: '123-456-7890',
      primaryAddress: '123 Main St, City'
    });

    await teachersPage.clickSubmit();

    // 4. Verify created
    await teachersPage.verifyTeacherCardVisible(teacherEmail, 'Sania Mirza');

    // 5. Edit Teacher
    await teachersPage.clickEditTeacher(teacherEmail);
    await teachersPage.waitForSubjectValue('Science');
    await teachersPage.fillInput('input[name="teachingSubject"]', 'Physics');
    await teachersPage.clickSubmit();

    // Verify edit
    await expect(teachersPage.getTeacherCard(teacherEmail)).toContainText('Physics');

    // 6. Delete Teacher
    await teachersPage.clickDeleteTeacher(teacherEmail);

    // Verify deleted
    await teachersPage.verifyTeacherCardNotVisible(teacherEmail);
  });

  test('Results Calculation Happy Path', async ({ page }) => {
    const studentsPage = new StudentsPage(page);
    const resultsPage = new ResultsPage(page);

    // 1. Create a dummy student first to map results to
    const studentId = getUniqueId();
    const studentName = `GPAStudent_${studentId}`;
    await studentsPage.navigate('/students');
    await studentsPage.clickAddStudent();
    await studentsPage.fillStudentDetails({
      firstName: studentName,
      lastName: 'Test',
      legacyId: studentId,
      dob: '2014-01-01',
      gender: 'Female',
      grade: '9',
      section: 'B',
      shift: 'Morning (7:00 AM - 1:00 PM)',
      community: 'General',
      discount: '0'
    });

    await studentsPage.fillEmergencyContact({
      name: 'Contact Name',
      relationship: 'Mother',
      phone: '987-654-3210'
    });

    await studentsPage.createNewParent({
      firstName: 'ParentGpa',
      lastName: 'Test',
      relationship: 'Father',
      phone: '123-456-7890',
      email: getUniqueEmail('parentgpa'),
      username: `parent_${studentId}`,
      password: 'password123',
      primaryAddress: 'Address info'
    });

    await studentsPage.clickSubmit();

    // Wait for student to load
    await studentsPage.verifyStudentInList(studentId, studentName);

    // 2. Navigate to Results page
    await resultsPage.navigate('/results');
    await resultsPage.verifyHeading();

    // 3. Add Result
    await resultsPage.clickNewGpaCalculation();
    await resultsPage.fillGpaCalculation({
      studentLabel: `${studentName} Test (ID: ${studentId})`,
      term: 'Mid Term',
      scores: ['85', '90', '95']
    });

    await resultsPage.clickSubmit();

    // 4. Verify result row exists and shows pass status
    await resultsPage.verifyStudentResultRow(studentName, 'A+', 'Pass');
  });

});
