# 📝 To-Do List Application

A modern, feature-rich to-do list application built with React and Tailwind CSS. Stay organized and productive with an intuitive task management system.

## ✨ Features

✅ **Add, Edit, Delete Tasks** - Full CRUD functionality
✅ **Mark Tasks Complete** - Visual feedback with strikethrough text
✅ **Priority Levels** - Low, Medium, High priority indicators
✅ **Due Dates** - Set deadlines and track overdue tasks
✅ **Local Storage** - All tasks automatically saved to browser storage
✅ **Search & Filter** - Find tasks by keyword
✅ **Filter by Status** - View All, Active, or Completed tasks
✅ **Statistics Dashboard** - Track progress with real-time stats
✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
✅ **Beautiful UI** - Modern gradient background and smooth animations

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ and npm or yarn

### Installation

```bash
cd todo-app
npm install
```

### Development

```bash
npm run dev
```

The application will open in your browser at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 📂 Project Structure

```
todo-app/
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx       # Form to add new tasks
│   │   ├── TodoList.jsx       # Container for all tasks
│   │   ├── TodoItem.jsx       # Individual task component
│   │   ├── TodoFilter.jsx     # Filter and search component
│   │   └── TodoStats.jsx      # Statistics dashboard
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── package.json               # Dependencies
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
└── index.html                 # HTML template
```

## 💻 How to Use

### Adding a Task
1. Enter task description in the input field
2. Select priority level (Low, Medium, High)
3. Optionally set a due date
4. Click "Add" button or press Enter

### Managing Tasks
- **Complete Task**: Click the checkbox next to a task
- **Edit Task**: Click the edit icon and modify the text
- **Delete Task**: Click the trash icon
- **Search**: Use the search field to find tasks
- **Filter**: Use filter buttons to view All, Active, or Completed tasks
- **Clear Completed**: Remove all completed tasks at once

## 🎨 Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **Storage**: Browser localStorage

## 💾 Local Storage

All tasks are automatically saved to your browser's localStorage. Your tasks will persist even after:
- Closing the browser
- Refreshing the page
- Restarting your computer

## 🔄 Data Format

Tasks are stored as JSON with the following structure:

```json
{
  "id": 1234567890,
  "text": "Task description",
  "completed": false,
  "priority": "medium",
  "dueDate": "2024-12-31",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

## 🎯 Future Enhancements

- [ ] Categories/Tags
- [ ] Recurring tasks
- [ ] Task subtasks
- [ ] Export/Import functionality
- [ ] Dark mode toggle
- [ ] Notifications/Reminders
- [ ] Cloud sync
- [ ] Multiple lists/projects
- [ ] Sorting options
- [ ] Task notes/descriptions

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

---

**Made with ❤️ to help you stay organized and productive!**
