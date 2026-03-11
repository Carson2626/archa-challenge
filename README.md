# Archa Expense Management System

A full-stack application for managing Expense Categories and Expense Codes.

## Tech Stack

**Backend:** Python, FastAPI, SQLAlchemy, SQLite  
**Frontend:** React, TypeScript, Vite

## Setup & Running

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Running Tests

```bash
# Backend
cd backend
pytest test_main.py -v

# Frontend
cd frontend
npm test
```

## API Endpoints

| Method | Endpoint               | Description               |
| ------ | ---------------------- | ------------------------- |
| GET    | /categories            | List all categories       |
| GET    | /categories/{id}/codes | List codes for a category |
| POST   | /categories/{id}/codes | Add a new code            |

---

## Questions

### 1. What was the most challenging part of this task and how did you overcome it?

The most challenging part was managing the state flow between category selection and expense code display. When a user clicks a category, the app needs to fetch codes, update the UI, and keep the form ready—all while handling loading states.

I solved this by:

- Using separate `useEffect` hooks for fetching categories (on mount) and codes (on selection change)
- Implementing loading states (`loadingCategories`, `loadingCodes`) to provide user feedback
- Creating focused, reusable components that receive data via props

### 2. If you had more time, what is one feature or improvement you would add?

I would add **optimistic UI updates** for adding expense codes. Currently, the UI waits for the API response before updating. With optimistic updates:

- The new code would appear instantly
- If the API fails, it would roll back and show an error
- This creates a more responsive user experience

Additionally, I'd consider adding:

- Form validation with real-time feedback
- Delete/edit functionality for expense codes
- Search/filter within expense codes
- Toast notifications for success/error feedback

### 3. End of Day Update

Hi Team,

Completed the expense management MVP today. The backend is running with FastAPI + SQLite, exposing all three required endpoints. The frontend displays categories, shows expense codes for selected categories, and includes a form to add new codes. Loading states and error handling are implemented. I've also added unit tests for both backend and frontend—all passing. Ready for review!

— Carson
