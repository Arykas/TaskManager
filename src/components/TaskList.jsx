import TaskItem from "./TaskItem";

function TaskList({ tasks, emptyMessage = "Задач пока нет" }) {
    if (tasks.length === 0) {
        return <p className="empty">{emptyMessage}</p>;
    }

    return (
        <div className="task-list">
            {tasks.map(task => (
                <TaskItem key={task.id} task={task} />
            ))}
        </div>
    );
}

export default TaskList;