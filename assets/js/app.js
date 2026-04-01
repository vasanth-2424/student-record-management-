const STORAGE_KEY = "student_records";
const SESSION_KEY = "student_records_logged_in";
const USERS_KEY = "users";
const CURRENT_USER_KEY = "student_records_current_user";
const PROFILE_KEY = "student_records_profile";
const THEME_KEY = "student_records_theme";
const ACTIVITY_KEY = "student_records_activity";
const APP_VERSION = "v1.1.0";

let students = [];
let editingStudentId = null;

let loginPage;
let dashboardPage;
let studentManagerPage;
let settingsPage;
let mainNav;
let navButtons;
let logoutBtn;
let openManagerBtn;
let loginForm;
let loginError;
let usernameInput;
let passwordInput;
let studentForm;
let saveBtn;
let cancelBtn;
let inputStudentId;
let inputStudentName;
let inputDepartment;
let inputPhoneNumber;
let studentIdError;
let studentNameError;
let departmentError;
let phoneNumberError;
let searchNameInput;
let searchIdInput;
let departmentFilter;
let exportCsvBtn;
let recordsTableBody;
let emptyState;
let totalStudentsEl;
let departmentSummaryEl;
let welcomeUserEl;
let profileNameInput;
let profileEmailInput;
let saveProfileBtn;
let currentPasswordInput;
let newPasswordInput;
let changePasswordBtn;
let lightModeBtn;
let darkModeBtn;
let backupDataBtn;
let restoreDataBtn;
let clearRecordsBtn;
let restoreFileInput;
let activityHistoryList;
let aboutProjectInfo;
let deleteAccountBtn;

function loadStudents() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to parse students from LocalStorage:", error);
    return [];
  }
}

function saveStudents(nextStudents) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextStudents));
  } catch (error) {
    console.error("Failed to save students to LocalStorage:", error);
  }
}

function isLoggedIn() {
  return window.localStorage.getItem(SESSION_KEY) === "true";
}

function setLoggedIn(status) {
  if (status) {
    window.localStorage.setItem(SESSION_KEY, "true");
  } else {
    window.localStorage.removeItem(SESSION_KEY);
  }
}

function loadUsers() {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function saveUsers(users) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function ensureDefaultUser() {
  const users = loadUsers();
  if (users.length > 0) return;
  const defaultUsers = [
    {
      name: "Admin User",
      username: "admin",
      email: "admin@example.com",
      password: "1234",
    },
  ];
  saveUsers(defaultUsers);
}

function getCurrentUser() {
  try {
    const raw = window.localStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

function setCurrentUser(user) {
  if (!user) {
    window.localStorage.removeItem(CURRENT_USER_KEY);
    return;
  }
  window.localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify({
      username: user.username,
      name: user.name,
      email: user.email,
    }),
  );
}

function loadProfile() {
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return { name: "Admin User", email: "admin@example.com" };
    const parsed = JSON.parse(raw);
    return {
      name: parsed?.name || "Admin User",
      email: parsed?.email || "admin@example.com",
    };
  } catch (error) {
    return { name: "Admin User", email: "admin@example.com" };
  }
}

function saveProfile(profile) {
  window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

function loadActivityHistory() {
  try {
    const raw = window.localStorage.getItem(ACTIVITY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function saveActivityHistory(history) {
  window.localStorage.setItem(ACTIVITY_KEY, JSON.stringify(history));
}

function addActivity(actionText) {
  const history = loadActivityHistory();
  history.unshift(`${new Date().toLocaleString()} - ${actionText}`);
  saveActivityHistory(history.slice(0, 30));
  renderActivityHistory();
}

function applyTheme(theme) {
  const useDark = theme === "dark";
  document.body.classList.toggle("dark-mode", useDark);
  window.localStorage.setItem(THEME_KEY, useDark ? "dark" : "light");
}

function init() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeApp);
  } else {
    initializeApp();
  }
}

function initializeApp() {
  loginPage = document.getElementById("loginPage");
  dashboardPage = document.getElementById("dashboardPage");
  studentManagerPage = document.getElementById("studentManagerPage");
  settingsPage = document.getElementById("settingsPage");
  mainNav = document.getElementById("mainNav");
  navButtons = document.querySelectorAll(".nav-btn");
  logoutBtn = document.getElementById("logoutBtn");
  openManagerBtn = document.getElementById("openManagerBtn");
  loginForm = document.getElementById("loginForm");
  loginError = document.getElementById("loginError");
  usernameInput = document.getElementById("username");
  passwordInput = document.getElementById("password");
  studentForm = document.getElementById("studentForm");
  saveBtn = document.getElementById("saveBtn");
  cancelBtn = document.getElementById("cancelBtn");
  inputStudentId = document.getElementById("studentId");
  inputStudentName = document.getElementById("studentName");
  inputDepartment = document.getElementById("department");
  inputPhoneNumber = document.getElementById("phoneNumber");
  studentIdError = document.getElementById("studentIdError");
  studentNameError = document.getElementById("studentNameError");
  departmentError = document.getElementById("departmentError");
  phoneNumberError = document.getElementById("phoneNumberError");
  searchNameInput = document.getElementById("searchNameInput");
  searchIdInput = document.getElementById("searchIdInput");
  departmentFilter = document.getElementById("departmentFilter");
  exportCsvBtn = document.getElementById("exportCsvBtn");
  recordsTableBody = document.getElementById("recordsTableBody");
  emptyState = document.getElementById("emptyState");
  totalStudentsEl = document.getElementById("totalStudents");
  departmentSummaryEl = document.getElementById("departmentSummary");
  welcomeUserEl = document.getElementById("welcomeUser");
  profileNameInput = document.getElementById("profileName");
  profileEmailInput = document.getElementById("profileEmail");
  saveProfileBtn = document.getElementById("saveProfileBtn");
  currentPasswordInput = document.getElementById("currentPassword");
  newPasswordInput = document.getElementById("newPassword");
  changePasswordBtn = document.getElementById("changePasswordBtn");
  lightModeBtn = document.getElementById("lightModeBtn");
  darkModeBtn = document.getElementById("darkModeBtn");
  backupDataBtn = document.getElementById("backupDataBtn");
  restoreDataBtn = document.getElementById("restoreDataBtn");
  clearRecordsBtn = document.getElementById("clearRecordsBtn");
  restoreFileInput = document.getElementById("restoreFileInput");
  activityHistoryList = document.getElementById("activityHistoryList");
  aboutProjectInfo = document.getElementById("aboutProjectInfo");
  deleteAccountBtn = document.getElementById("deleteAccountBtn");

  ensureDefaultUser();
  students = loadStudents();
  applyTheme(window.localStorage.getItem(THEME_KEY) || "light");

  setupEvents();
  initializeSettingsView();
  updateDepartmentFilterOptions();
  refreshViews();

  if (isLoggedIn()) {
    if (!getCurrentUser()) {
      const users = loadUsers();
      if (users.length > 0) setCurrentUser(users[0]);
    }
    showApp();
    switchPage("dashboard");
  } else {
    showLogin();
  }
}

function initializeSettingsView() {
  const currentUser = getCurrentUser();
  const profile = currentUser
    ? { name: currentUser.name || "", email: currentUser.email || "" }
    : loadProfile();
  if (profileNameInput) profileNameInput.value = profile.name;
  if (profileEmailInput) profileEmailInput.value = profile.email;
  if (aboutProjectInfo) {
    aboutProjectInfo.textContent = `Student Record Management System ${APP_VERSION} | Frontend: HTML, CSS, JavaScript | Storage: LocalStorage`;
  }
  renderActivityHistory();
}

function renderActivityHistory() {
  if (!activityHistoryList) return;
  const history = loadActivityHistory();
  activityHistoryList.innerHTML = "";
  if (history.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No activity yet.";
    activityHistoryList.appendChild(li);
    return;
  }
  history.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    activityHistoryList.appendChild(li);
  });
}

function setupEvents() {
  if (loginForm) {
    loginForm.addEventListener("submit", handleLoginSubmit);
  }
  if (logoutBtn) {
    logoutBtn.addEventListener("click", handleLogout);
  }
  if (openManagerBtn) {
    openManagerBtn.addEventListener("click", () => switchPage("manager"));
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const page = btn.getAttribute("data-page");
      switchPage(page);
    });
  });

  if (studentForm) {
    studentForm.addEventListener("submit", handleFormSubmit);
  }
  if (cancelBtn) {
    cancelBtn.addEventListener("click", resetForm);
  }

  if (searchNameInput) searchNameInput.addEventListener("input", renderRecordsTable);
  if (searchIdInput) searchIdInput.addEventListener("input", renderRecordsTable);
  if (departmentFilter) departmentFilter.addEventListener("change", renderRecordsTable);
  if (exportCsvBtn) exportCsvBtn.addEventListener("click", exportStudentsAsCsv);

  if (inputStudentId) inputStudentId.addEventListener("blur", () => validateField("studentId"));
  if (inputStudentName) inputStudentName.addEventListener("blur", () => validateField("studentName"));
  if (inputDepartment) inputDepartment.addEventListener("blur", () => validateField("department"));
  if (inputPhoneNumber) inputPhoneNumber.addEventListener("blur", () => validateField("phoneNumber"));

  if (saveProfileBtn) {
    saveProfileBtn.addEventListener("click", handleSaveProfile);
  }
  if (changePasswordBtn) {
    changePasswordBtn.addEventListener("click", handleChangePassword);
  }
  if (lightModeBtn) {
    lightModeBtn.addEventListener("click", () => {
      applyTheme("light");
      addActivity("Switched appearance to light mode");
    });
  }
  if (darkModeBtn) {
    darkModeBtn.addEventListener("click", () => {
      applyTheme("dark");
      addActivity("Switched appearance to dark mode");
    });
  }
  if (backupDataBtn) {
    backupDataBtn.addEventListener("click", handleBackupData);
  }
  if (restoreDataBtn && restoreFileInput) {
    restoreDataBtn.addEventListener("click", () => restoreFileInput.click());
    restoreFileInput.addEventListener("change", handleRestoreData);
  }
  if (clearRecordsBtn) {
    clearRecordsBtn.addEventListener("click", handleClearRecords);
  }
  if (deleteAccountBtn) {
    deleteAccountBtn.addEventListener("click", handleDeleteAccount);
  }
}

function handleLoginSubmit(event) {
  event.preventDefault();
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();
  const users = loadUsers();
  const matchedUser = users.find(
    (user) => user.username === username && user.password === password,
  );

  if (matchedUser) {
    setLoggedIn(true);
    setCurrentUser(matchedUser);
    if (loginError) loginError.textContent = "";
    loginForm.reset();
    showApp();
    switchPage("dashboard");
    addActivity(`Logged in as ${matchedUser.username}`);
  } else if (loginError) {
    loginError.textContent = "Invalid login";
  }
}

function handleLogout() {
  addActivity("Logged out");
  setLoggedIn(false);
  setCurrentUser(null);
  resetForm();
  showLogin();
}

function handleSaveProfile() {
  const name = (profileNameInput?.value || "").trim();
  const email = (profileEmailInput?.value || "").trim();
  const currentUser = getCurrentUser();
  if (!name || !email) {
    window.alert("Please enter both name and email.");
    return;
  }
  if (!currentUser?.username) {
    window.alert("No logged in user.");
    return;
  }
  const users = loadUsers();
  const userIndex = users.findIndex((user) => user.username === currentUser.username);
  if (userIndex === -1) {
    window.alert("User account not found.");
    return;
  }
  users[userIndex].name = name;
  users[userIndex].email = email;
  saveUsers(users);
  setCurrentUser(users[userIndex]);
  saveProfile({ name, email });
  showApp();
  addActivity("Updated profile information");
  window.alert("Profile updated.");
}

function handleChangePassword() {
  const currentValue = (currentPasswordInput?.value || "").trim();
  const newValue = (newPasswordInput?.value || "").trim();
  const currentUser = getCurrentUser();
  if (!currentValue || !newValue) {
    window.alert("Please provide current and new password.");
    return;
  }
  if (!currentUser?.username) {
    window.alert("No logged in user.");
    return;
  }
  const users = loadUsers();
  const userIndex = users.findIndex((user) => user.username === currentUser.username);
  if (userIndex === -1) {
    window.alert("User account not found.");
    return;
  }
  if (users[userIndex].password !== currentValue) {
    window.alert("Current password is incorrect.");
    return;
  }
  if (newValue.length < 4) {
    window.alert("New password must be at least 4 characters.");
    return;
  }
  users[userIndex].password = newValue;
  saveUsers(users);
  if (currentPasswordInput) currentPasswordInput.value = "";
  if (newPasswordInput) newPasswordInput.value = "";
  addActivity("Changed account password");
  window.alert("Password changed successfully.");
}

function handleBackupData() {
  const data = {
    exportedAt: new Date().toISOString(),
    students,
    profile: loadProfile(),
    activity: loadActivityHistory(),
    theme: window.localStorage.getItem(THEME_KEY) || "light",
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "student-records-backup.json");
  link.click();
  URL.revokeObjectURL(url);
  addActivity("Backed up data");
}

function handleRestoreData(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      if (!Array.isArray(parsed.students)) {
        window.alert("Invalid backup file.");
        return;
      }
      students = parsed.students;
      saveStudents(students);
      if (parsed.profile) saveProfile(parsed.profile);
      if (Array.isArray(parsed.activity)) saveActivityHistory(parsed.activity);
      if (parsed.theme === "dark" || parsed.theme === "light") applyTheme(parsed.theme);
      initializeSettingsView();
      refreshViews();
      addActivity("Restored data from backup");
      window.alert("Data restored successfully.");
    } catch (error) {
      window.alert("Failed to restore data. Invalid JSON.");
    } finally {
      if (restoreFileInput) restoreFileInput.value = "";
    }
  };
  reader.readAsText(file);
}

function handleClearRecords() {
  const confirmed = window.confirm("Clear all student records?");
  if (!confirmed) return;
  students = [];
  saveStudents(students);
  resetForm();
  refreshViews();
  addActivity("Cleared all student records");
}

function handleDeleteAccount() {
  const currentUser = getCurrentUser();
  if (!currentUser?.username) {
    window.alert("No logged in user.");
    return;
  }
  const confirmed = window.confirm("Delete account permanently? This cannot be undone.");
  if (!confirmed) return;
  const finalConfirm = window.confirm("Final confirmation: permanently delete account and all data?");
  if (!finalConfirm) return;
  const users = loadUsers().filter((user) => user.username !== currentUser.username);
  saveUsers(users);
  window.localStorage.removeItem(STORAGE_KEY);
  window.localStorage.removeItem(PROFILE_KEY);
  window.localStorage.removeItem(ACTIVITY_KEY);
  window.localStorage.removeItem(THEME_KEY);
  window.localStorage.removeItem(SESSION_KEY);
  window.localStorage.removeItem(CURRENT_USER_KEY);
  students = [];
  window.alert("Account deleted.");
  showLogin();
}

function showLogin() {
  loginPage.classList.add("active");
  dashboardPage.classList.remove("active");
  studentManagerPage.classList.remove("active");
  settingsPage.classList.remove("active");
  mainNav.classList.add("hidden");
  logoutBtn.classList.add("hidden");
}

function showApp() {
  loginPage.classList.remove("active");
  mainNav.classList.remove("hidden");
  logoutBtn.classList.remove("hidden");
  const currentUser = getCurrentUser();
  if (welcomeUserEl) {
    welcomeUserEl.textContent = currentUser?.username
      ? `Welcome, ${currentUser.username}`
      : "Welcome";
  }
}

function switchPage(pageName) {
  dashboardPage.classList.toggle("active", pageName === "dashboard");
  studentManagerPage.classList.toggle("active", pageName === "manager");
  settingsPage.classList.toggle("active", pageName === "settings");

  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-page") === pageName);
  });

  if (pageName === "manager") {
    renderRecordsTable();
  } else if (pageName === "dashboard") {
    updateDashboard();
  } else if (pageName === "settings") {
    initializeSettingsView();
  }
}

function validateField(fieldName) {
  let isValid = true;
  let errorMessage = "";

  if (fieldName === "studentId") {
    const value = inputStudentId.value.trim();
    if (!value) {
      isValid = false;
      errorMessage = "Student ID is required";
    } else if (students.some((student) => student.studentId === value && student.studentId !== editingStudentId)) {
      isValid = false;
      errorMessage = "Student ID already exists";
    }
    studentIdError.textContent = errorMessage;
  }

  if (fieldName === "studentName") {
    const value = inputStudentName.value.trim();
    if (!value) {
      isValid = false;
      errorMessage = "Student name is required";
    }
    studentNameError.textContent = errorMessage;
  }

  if (fieldName === "department") {
    const value = inputDepartment.value.trim();
    if (!value) {
      isValid = false;
      errorMessage = "Department is required";
    }
    departmentError.textContent = errorMessage;
  }

  if (fieldName === "phoneNumber") {
    const value = inputPhoneNumber.value.trim();
    if (!value) {
      isValid = false;
      errorMessage = "Phone number is required";
    } else if (!/^\d{10}$/.test(value)) {
      isValid = false;
      errorMessage = "Phone number must be exactly 10 digits";
    }
    phoneNumberError.textContent = errorMessage;
  }

  return isValid;
}

function validateForm() {
  const a = validateField("studentId");
  const b = validateField("studentName");
  const c = validateField("department");
  const d = validateField("phoneNumber");
  return a && b && c && d;
}

function handleFormSubmit(event) {
  event.preventDefault();
  if (!validateForm()) return;
  const wasEditing = Boolean(editingStudentId);

  const student = {
    studentId: inputStudentId.value.trim(),
    studentName: inputStudentName.value.trim(),
    department: inputDepartment.value.trim(),
    phoneNumber: inputPhoneNumber.value.trim(),
  };

  if (editingStudentId) {
    students = students.map((item) => (item.studentId === editingStudentId ? student : item));
  } else {
    students.push(student);
  }

  saveStudents(students);
  addActivity(
    wasEditing
      ? `Updated student record ${student.studentId}`
      : `Added student record ${student.studentId}`,
  );
  resetForm();
  refreshViews();
}

function resetForm() {
  studentForm.reset();
  editingStudentId = null;
  saveBtn.textContent = "Save Student";
  cancelBtn.style.display = "none";
  studentIdError.textContent = "";
  studentNameError.textContent = "";
  departmentError.textContent = "";
  phoneNumberError.textContent = "";
}

function startEditStudent(studentId) {
  const student = students.find((item) => item.studentId === studentId);
  if (!student) return;

  editingStudentId = studentId;
  inputStudentId.value = student.studentId;
  inputStudentName.value = student.studentName;
  inputDepartment.value = student.department;
  inputPhoneNumber.value = student.phoneNumber;
  saveBtn.textContent = "Update Student";
  cancelBtn.style.display = "inline-flex";
  inputStudentId.focus();
}

function deleteStudent(studentId) {
  const student = students.find((item) => item.studentId === studentId);
  if (!student) return;

  const confirmed = window.confirm(`Delete ${student.studentName} (${student.studentId})?`);
  if (!confirmed) return;

  students = students.filter((item) => item.studentId !== studentId);
  saveStudents(students);
  addActivity(`Deleted student record ${studentId}`);

  if (editingStudentId === studentId) {
    resetForm();
  }

  refreshViews();
}

function getFilteredStudents() {
  const nameSearch = (searchNameInput.value || "").trim().toLowerCase();
  const idSearch = (searchIdInput.value || "").trim().toLowerCase();
  const deptFilter = (departmentFilter.value || "").trim().toLowerCase();

  return students.filter((student) => {
    const matchesName = !nameSearch || student.studentName.toLowerCase().includes(nameSearch);
    const matchesId = !idSearch || student.studentId.toLowerCase().includes(idSearch);
    const matchesDepartment = !deptFilter || student.department.toLowerCase() === deptFilter;
    return matchesName && matchesId && matchesDepartment;
  });
}

function renderRecordsTable() {
  const filteredStudents = getFilteredStudents();
  recordsTableBody.innerHTML = "";

  if (filteredStudents.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  filteredStudents.forEach((student) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${escapeHtml(student.studentId)}</td>
      <td>${escapeHtml(student.studentName)}</td>
      <td>${escapeHtml(student.department)}</td>
      <td>${escapeHtml(student.phoneNumber)}</td>
      <td class="actions-cell">
        <button type="button" class="btn btn-edit" data-edit="${escapeHtml(student.studentId)}">Edit</button>
        <button type="button" class="btn btn-delete" data-delete="${escapeHtml(student.studentId)}">Delete</button>
      </td>
    `;
    recordsTableBody.appendChild(row);
  });

  recordsTableBody.querySelectorAll("[data-edit]").forEach((btn) => {
    btn.addEventListener("click", () => startEditStudent(btn.getAttribute("data-edit")));
  });
  recordsTableBody.querySelectorAll("[data-delete]").forEach((btn) => {
    btn.addEventListener("click", () => deleteStudent(btn.getAttribute("data-delete")));
  });
}

function updateDashboard() {
  totalStudentsEl.textContent = String(students.length);

  const departmentCounts = students.reduce((acc, student) => {
    const key = student.department.trim() || "Unknown";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const departments = Object.keys(departmentCounts).sort();
  departmentSummaryEl.innerHTML = "";

  if (departments.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No departments available";
    departmentSummaryEl.appendChild(li);
    return;
  }

  departments.forEach((department) => {
    const li = document.createElement("li");
    li.textContent = `${department}: ${departmentCounts[department]}`;
    departmentSummaryEl.appendChild(li);
  });
}

function updateDepartmentFilterOptions() {
  const currentValue = departmentFilter.value;
  const departments = [...new Set(students.map((student) => student.department.trim()).filter(Boolean))].sort();
  departmentFilter.innerHTML = '<option value="">All Departments</option>';
  departments.forEach((department) => {
    const option = document.createElement("option");
    option.value = department;
    option.textContent = department;
    departmentFilter.appendChild(option);
  });
  departmentFilter.value = departments.includes(currentValue) ? currentValue : "";
}

function exportStudentsAsCsv() {
  if (students.length === 0) {
    window.alert("No student records to export.");
    return;
  }

  const header = ["Student ID", "Name", "Department", "Phone Number"];
  const rows = students.map((student) => [
    student.studentId,
    student.studentName,
    student.department,
    student.phoneNumber,
  ]);

  const csvContent = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "student-records.csv");
  link.click();
  URL.revokeObjectURL(url);
}

function refreshViews() {
  updateDepartmentFilterOptions();
  renderRecordsTable();
  updateDashboard();
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

init();
