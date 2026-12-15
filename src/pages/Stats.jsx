import { useTasks, getDueStatus } from "../context/TaskContext";

function Stats() {
    const { tasks } = useTasks();

    const completed = tasks.filter(task => task.completed).length;
    const active = tasks.length - completed;
    const overdue = tasks.filter(
        task => !task.completed && getDueStatus(task.dueDate, task.completed) === 'overdue'
    ).length;
    const favorites = tasks.filter(task => task.favorite).length;

    const allSubtasks = tasks.flatMap(t => t.subtasks || []);
    const doneSubtasks = allSubtasks.filter(s => s.done).length;
    const totalSubtasks = allSubtasks.length;

    const mainProgress = tasks.length > 0
        ? Math.round((completed / tasks.length) * 100)
        : 0;
    const subtasksProgress = totalSubtasks > 0
        ? Math.round((doneSubtasks / totalSubtasks) * 100)
        : 0;

    return (
        <main className="container">
            <h1>Статистика</h1>

            <div className="progress-card">
                <div className="progress-header">
                    <span>Общий прогресс</span>
                    <span className="progress-value">{mainProgress}%</span>
                </div>
                <div className="progress-bar large">
                    <div className="progress-fill" style={{ width: `${mainProgress}%` }} />
                </div>
                <p className="progress-hint">
                    Выполнено {completed} из {tasks.length} задач
                </p>
            </div>

            {totalSubtasks > 0 && (
                <div className="progress-card">
                    <div className="progress-header">
                        <span>Прогресс подзадач</span>
                        <span className="progress-value">{doneSubtasks}/{totalSubtasks}</span>
                    </div>
                    <div className="progress-bar large">
                        <div className="progress-fill" style={{ width: `${subtasksProgress}%` }} />
                    </div>
                    <p className="progress-hint">
                        {subtasksProgress}% подзадач выполнено
                    </p>
                </div>
            )}

            <div className="stats">
                <div>
                    <h2>{tasks.length}</h2>
                    <p>Всего задач</p>
                </div>
                <div>
                    <h2>{active}</h2>
                    <p>Активные</p>
                </div>
                <div>
                    <h2>{completed}</h2>
                    <p>Выполненные</p>
                </div>
                <div>
                    <h2>{overdue}</h2>
                    <p>Просрочено</p>
                </div>
                <div>
                    <h2>{favorites}</h2>
                    <p>В избранном</p>
                </div>
            </div>
        </main>
    );
}

export default Stats;