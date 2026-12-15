import { useState } from "react";
import { useTasks, getDueStatus, formatDueDate } from "../context/TaskContext";

function TaskItem({ task }) {
    const {
        deleteTask, toggleTask, updateTask, toggleFavorite,
        addSubtask, toggleSubtask, deleteSubtask,
    } = useTasks();

    const [isEditing, setIsEditing] = useState(false);
    const [newTitle, setNewTitle] = useState(task.title);
    const [newPriority, setNewPriority] = useState(task.priority);
    const [newDueDate, setNewDueDate] = useState(task.dueDate || '');

    const subtasks = task.subtasks || [];
    const doneCount = subtasks.filter(s => s.done).length;
    const progress = subtasks.length > 0
        ? Math.round((doneCount / subtasks.length) * 100)
        : 0;

    const [showSubtasks, setShowSubtasks] = useState(subtasks.length > 0);
    const [newSubtask, setNewSubtask] = useState('');

    const dueStatus = getDueStatus(task.dueDate, task.completed);
    const dueLabel = formatDueDate(task.dueDate);

    function handleSave() {
        if (newTitle.trim() === '') return;
        updateTask(task.id, newTitle, newPriority, newDueDate || null);
        setIsEditing(false);
    }

    function handleCancel() {
        setNewTitle(task.title);
        setNewPriority(task.priority);
        setNewDueDate(task.dueDate || '');
        setIsEditing(false);
    }

    function handleAddSubtask(e) {
        e.preventDefault();
        if (newSubtask.trim() === '') return;
        addSubtask(task.id, newSubtask.trim());
        setNewSubtask('');
    }

    return (
        <div className={`task-item due-${dueStatus || 'none'}`}>
            {isEditing ? (
                <div className="task-edit">
                    <input
                        value={newTitle}
                        onChange={e => setNewTitle(e.target.value)}
                        autoFocus
                    />
                    <select value={newPriority} onChange={e => setNewPriority(e.target.value)}>
                        <option value="Низкий">Низкий</option>
                        <option value="Средний">Средний</option>
                        <option value="Высокий">Высокий</option>
                    </select>
                    <input
                        type="date"
                        value={newDueDate}
                        onChange={e => setNewDueDate(e.target.value)}
                    />
                    <button onClick={handleSave}>Сохранить</button>
                    <button className="btn-cancel" onClick={handleCancel}>Отмена</button>
                </div>
            ) : (
                <>
                    <div className="task-main">
                        <div className="task-content">
                            <span className={`task-title ${task.completed ? 'completed' : ''}`}>
                                {task.title}
                            </span>
                            <span className={`priority ${task.priority}`}>{task.priority}</span>
                            {dueLabel && (
                                <span className={`due-badge ${dueStatus}`}>
                                    {dueStatus === 'overdue' && '⚠ '}
                                    {dueLabel}
                                </span>
                            )}
                            {subtasks.length > 0 && (
                                <span className="subtask-chip">
                                    ☑ {doneCount}/{subtasks.length}
                                </span>
                            )}
                        </div>

                        <button
                            className={`fav-btn ${task.favorite ? 'active' : ''}`}
                            onClick={() => toggleFavorite(task.id)}
                            title={task.favorite ? 'Убрать из избранного' : 'В избранное'}
                        >
                            {task.favorite ? '★' : '☆'}
                        </button>

                        <div className="task-actions">
                            <button className="btn-edit" onClick={() => setIsEditing(true)}>
                                Изменить
                            </button>
                            <button className="btn-toggle" onClick={() => toggleTask(task.id)}>
                                {task.completed ? 'Вернуть' : 'Готово'}
                            </button>
                            <button className="btn-delete" onClick={() => deleteTask(task.id)}>
                                Удалить
                            </button>
                        </div>
                    </div>

                    {/* ===== ПОДЗАДАЧИ ===== */}
                    <div className="subtasks-block">
                        <button
                            className="subtasks-toggle"
                            onClick={() => setShowSubtasks(v => !v)}
                        >
                            <span className={`subtasks-arrow ${showSubtasks ? 'open' : ''}`}>▸</span>
                            <span>Подзадачи</span>
                            {subtasks.length > 0 && (
                                <span className="subtasks-counter">
                                    {doneCount}/{subtasks.length}
                                </span>
                            )}
                        </button>

                        {showSubtasks && (
                            <div className="subtasks-section">
                                {subtasks.length > 0 && (
                                    <div className="subtask-progress">
                                        <div className="progress-bar">
                                            <div
                                                className="progress-fill"
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                        <span className="subtask-progress-value">{progress}%</span>
                                    </div>
                                )}

                                {subtasks.length > 0 && (
                                    <div className="subtasks-list">
                                        {subtasks.map(sub => (
                                            <div className="subtask-item" key={sub.id}>
                                                <button
                                                    className={`subtask-checkbox ${sub.done ? 'checked' : ''}`}
                                                    onClick={() => toggleSubtask(task.id, sub.id)}
                                                    title={sub.done ? 'Отменить' : 'Готово'}
                                                >
                                                    {sub.done && '✓'}
                                                </button>
                                                <span className={`subtask-title ${sub.done ? 'done' : ''}`}>
                                                    {sub.title}
                                                </span>
                                                <button
                                                    className="subtask-delete"
                                                    onClick={() => deleteSubtask(task.id, sub.id)}
                                                    title="Удалить подзадачу"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <form className="subtask-form" onSubmit={handleAddSubtask}>
                                    <input
                                        type="text"
                                        placeholder="Добавить подзадачу..."
                                        value={newSubtask}
                                        onChange={e => setNewSubtask(e.target.value)}
                                    />
                                    <button type="submit" title="Добавить">+</button>
                                </form>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export default TaskItem;