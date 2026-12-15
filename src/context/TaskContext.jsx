import { createContext, useContext, useState, useEffect } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('tasks');
        const parsed = saved ? JSON.parse(saved) : [];
        return parsed.map(t => ({
            ...t,
            favorite: t.favorite ?? false,
            dueDate: t.dueDate ?? null,
            createdAt: t.createdAt ?? t.id,
            subtasks: t.subtasks ?? [],
        }));
    });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    function addTask(title, priority, dueDate = null) {
        const newTask = {
            id: Date.now(),
            title,
            priority,
            dueDate,
            completed: false,
            favorite: false,
            createdAt: Date.now(),
            subtasks: [],
        };
        setTasks([...tasks, newTask]);
    }

    function deleteTask(id) {
        setTasks(tasks.filter(task => task.id !== id));
    }

    function toggleTask(id) {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    }

    function updateTask(id, newTitle, newPriority, newDueDate) {
        setTasks(tasks.map(task =>
            task.id === id
                ? {
                    ...task,
                    title: newTitle ?? task.title,
                    priority: newPriority ?? task.priority,
                    dueDate: newDueDate !== undefined ? newDueDate : task.dueDate,
                }
                : task
        ));
    }

    function toggleFavorite(id) {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, favorite: !task.favorite } : task
        ));
    }

    /* ===== ПОДЗАДАЧИ ===== */
    function addSubtask(taskId, title) {
        setTasks(tasks.map(task =>
            task.id === taskId
                ? {
                    ...task,
                    subtasks: [
                        ...(task.subtasks || []),
                        { id: Date.now(), title, done: false },
                    ],
                }
                : task
        ));
    }

    function toggleSubtask(taskId, subtaskId) {
        setTasks(tasks.map(task =>
            task.id === taskId
                ? {
                    ...task,
                    subtasks: (task.subtasks || []).map(s =>
                        s.id === subtaskId ? { ...s, done: !s.done } : s
                    ),
                }
                : task
        ));
    }

    function deleteSubtask(taskId, subtaskId) {
        setTasks(tasks.map(task =>
            task.id === taskId
                ? {
                    ...task,
                    subtasks: (task.subtasks || []).filter(s => s.id !== subtaskId),
                }
                : task
        ));
    }

    return (
        <TaskContext.Provider value={{
            tasks,
            addTask,
            deleteTask,
            toggleTask,
            updateTask,
            toggleFavorite,
            addSubtask,
            toggleSubtask,
            deleteSubtask,
        }}>
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    return useContext(TaskContext);
}

/* ===== Утилиты для работы с дедлайнами ===== */

export function getDueStatus(dueDate, completed) {
    if (!dueDate) return null;
    if (completed) return 'done';

    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);

    const diffDays = Math.round((due - now) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'overdue';
    if (diffDays === 0) return 'today';
    if (diffDays <= 2) return 'soon';
    return 'later';
}

export function formatDueDate(dueDate) {
    if (!dueDate) return null;
    const d = new Date(dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    d.setHours(0, 0, 0, 0);
    const diff = Math.round((d - today) / (1000 * 60 * 60 * 24));

    if (diff === 0) return 'Сегодня';
    if (diff === 1) return 'Завтра';
    if (diff === -1) return 'Вчера';
    if (diff < 0) return `Просрочено на ${Math.abs(diff)} дн.`;
    if (diff <= 7) return `Через ${diff} дн.`;

    return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
}