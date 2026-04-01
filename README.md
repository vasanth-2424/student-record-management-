# Student Record Management System

A simple, clean Student Record Management System built with HTML, CSS, and vanilla JavaScript. Data is stored locally in the browser using LocalStorage.

## Features

- **Two Pages:**
  1. **Add Student Page** - Add new students or edit existing records
  2. **Saved Records Page** - View, search, edit, and delete all saved student records

- **Student Fields:**
  - Student ID (unique identifier)
  - Student Name
  - Department
  - Phone Number

- **Functionality:**
  - Add new student records
  - Edit existing student records
  - Delete student records
  - Search/filter records by any field
  - Input validation with real-time error messages
  - Dashboard showing total number of students
  - Responsive design for mobile and desktop

## Project Structure

```
student record management/
├── index.html              # Main HTML file with both pages
├── README.md              # This file
├── assets/
│   ├── css/
│   │   └── styles.css     # All styling
│   └── js/
│       ├── app.js         # Main application logic
│       └── storage.js     # LocalStorage helper functions
```

## How to Use

### Running the Application

1. **Option 1: Direct File Opening**
   - Simply open `index.html` in your web browser
   - Note: Some browsers may have restrictions on LocalStorage when opening files directly

2. **Option 2: Using a Local Server (Recommended)**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (if you have serve installed)
   npx serve .
   
   # Then open http://localhost:8000 in your browser
   ```

### Adding a Student

1. Click on the **"Add Student"** tab
2. Fill in all required fields:
   - **Student ID**: Must be unique (letters, numbers, and hyphens only)
   - **Student Name**: Letters and spaces only
   - **Department**: Any text
   - **Phone Number**: Numbers, +, -, spaces, and parentheses allowed
3. Click **"Save Student"** button
4. The form will validate inputs and show error messages if needed
5. Upon successful save, you'll be redirected to the Saved Records page

### Editing a Student

1. Go to the **"Saved Records"** page
2. Find the student record you want to edit
3. Click the **"Edit"** button next to the record
4. You'll be taken to the Add Student page with the form pre-filled
5. Make your changes
6. Click **"Update Student"** to save changes
7. Click **"Cancel Edit"** to cancel editing

### Deleting a Student

1. Go to the **"Saved Records"** page
2. Find the student record you want to delete
3. Click the **"Delete"** button next to the record
4. Confirm the deletion in the popup dialog

### Searching Records

1. Go to the **"Saved Records"** page
2. Use the search bar at the top
3. Type any part of Student ID, Name, Department, or Phone Number
4. The table will filter automatically as you type

## Data Storage

- All student records are stored in the browser's LocalStorage
- Data persists between browser sessions
- Data is specific to the browser and domain where the application is running
- To clear all data, you can clear your browser's LocalStorage for this site

## Validation Rules

- **Student ID**: Required, must be unique, alphanumeric with hyphens only
- **Student Name**: Required, letters and spaces only
- **Department**: Required, any text
- **Phone Number**: Required, numbers, +, -, spaces, and parentheses allowed

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Requires LocalStorage support (available in all modern browsers)

## Customization

You can customize the application by modifying:

- **Colors/Styling**: Edit `assets/css/styles.css`
- **Validation Rules**: Modify validation functions in `assets/js/app.js`
- **Fields**: Add/remove fields by updating the HTML form and JavaScript logic

## Notes

- The application uses a single-page architecture with two views
- Navigation between pages is handled via JavaScript
- All data is stored client-side only (no backend/server required)
- Student IDs must be unique - the system will prevent duplicate IDs
