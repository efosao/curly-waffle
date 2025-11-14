# React Native Technical Interview - Task Manager App

## 🎯 Objective

Build a functional Task Management mobile app using React Native and TypeScript. You have **45 minutes** to implement the core features. You're welcome to use AI tools to help with implementation.

## 🚀 Getting Started

### Option 1: Local Development
**Want your IDE?** Click "Download" in Snack and run locally
```bash
npm install
npx expo start
# Press 'i' for iOS, 'a' for Android, or scan QR code
```

### Option 2: Expo Snack

Start coding! Edit in the browser, test on simulator/device

## 📋 Requirements

### Core Features (Must Have)

1. **Task CRUD Operations**
   - Create new tasks with title, description, priority, and optional due date
   - Read/list all tasks with filtering and sorting
   - Update existing tasks (edit all fields)
   - Delete tasks with confirmation

2. **Task Management**
   - Mark tasks as complete/incomplete
   - Filter tasks by search query (title/description)
   - Sort tasks by priority (high → medium → low) and then by due date
   - Display priority indicators with visual styling

3. **Persistence**
   - Save tasks to AsyncStorage
   - Load tasks on app launch

4. **User Interface**
   - Clean, modern UI
   - Task list with proper styling based on completion status
   - Task detail screen with edit functionality

### Nice to Have (Bonus Points)

- Form validation
- Loading states
- Error handling
- Animations/transitions
- Accessibility improvements

## 📁 Project Structure

```
App.tsx                    # Main app component with navigation (entry point)
src/
├── components/
│   └── TaskItem.tsx      # Task list item component (TODO: implement styling)
├── contexts/
│   └── TasksContext.tsx  # Task state management (TODO: implement CRUD)
├── screens/
│   ├── HomeScreen.tsx    # Task list screen (TODO: implement features)
│   └── TaskDetailScreen.tsx # Task detail/edit screen (TODO: implement)
└── types/
    └── index.ts          # TypeScript type definitions
```

## ✅ What's Already Done

- ✅ Project setup with Expo and TypeScript
- ✅ Navigation structure (React Navigation)
- ✅ Basic UI components and styling
- ✅ TypeScript types and interfaces
- ✅ Context API setup for state management
- ✅ Screen layouts and basic structure

## 🎨 What You Need to Implement

### 1. TasksContext (`src/contexts/TasksContext.tsx`)

- `loadTasks()`: Load tasks from AsyncStorage on mount
- `saveTasks()`: Save tasks to AsyncStorage whenever tasks change
- `addTask()`: Create new task with generated ID and timestamp
- `updateTask()`: Update existing task fields
- `deleteTask()`: Remove task from list
- `toggleTaskComplete()`: Toggle task completion status

### 2. HomeScreen (`src/screens/HomeScreen.tsx`)

- Filter tasks based on `searchQuery` (search in title and description)
- Sort tasks by priority, then by due date
- Implement `handleAddTask()` to create new tasks

### 3. TaskDetailScreen (`src/screens/TaskDetailScreen.tsx`)

- Create editable form fields for all task properties
- Implement save functionality
- Implement delete with confirmation dialog
- Add priority selector

### 4. TaskItem (`src/components/TaskItem.tsx`)

- Style priority badges with colors (high=red, medium=yellow, low=green)
- Style completed tasks (opacity, strikethrough)
- Format and display due dates

## 🎨 Design Guidelines

- Use Material Design color palette:
  - Primary: `#6200ee` (purple)
  - Error: `#d32f2f` (red)
  - Priority High: `#d32f2f`
  - Priority Medium: `#ff9800`
  - Priority Low: `#4caf50`
- Maintain consistent spacing (8px grid)
- Ensure good contrast for accessibility

## 📝 Notes

- All TODOs in the code are marked with `// TODO:` comments
- You can modify any existing code as needed
- Focus on functionality first, polish later
- If you run out of time, document what you would do next

## 🔍 Evaluation Criteria

- **Functionality**: Do the features work as expected?
- **Code Quality**: Is the code clean, readable, and maintainable?
- **TypeScript**: Proper type usage and safety
- **State Management**: Efficient state updates and persistence
- **UI/UX**: Is the interface intuitive and visually appealing?
- **Error Handling**: Are edge cases handled gracefully?

---

**Good luck! 🚀**
