import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function TaskForm() {
    const { addTask } = useTasks();
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState('Средний');
    const [dueDate, setDueDate] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        if (title.trim() === '') return;
        addTask(title, priority, dueDate || null);
        setTitle('');
        setPriority('Средний');
        setDueDate('');
    }

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <input
                type="text"
                placeholder="Введите новую задачу"
                value={title}
                onChange={e => setTitle(e.target.value)}
            />
            <select value={priority} onChange={e => setPriority(e.target.value)}>
                <option value="Низкий">Низкий</option>
                <option value="Средний">Средний</option>
                <option value="Высокий">Высокий</option>
            </select>
            <input
                type="date"
                className="due-input"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                title="Срок выполнения"
            />
            <button type="submit">Добавить</button>
        </form>
    );
}

export default TaskForm;