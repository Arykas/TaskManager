import { useState, useMemo } from "react";
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useTasks, getDueStatus } from "../context/TaskContext";

const PRIORITY_ORDER = { 'Высокий': 0, 'Средний': 1, 'Низкий': 2 };

function Home() {
    const { tasks } = useTasks();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('created');

    const filteredTasks = useMemo(() => {
        let result = tasks.filter(task => {
            const matchesFilter =
                filter === 'all' ||
                (filter === 'active' && !task.completed) ||
                (filter === 'completed' && task.completed) ||
                (filter === 'overdue' && !task.completed &&
                    getDueStatus(task.dueDate, task.completed) === 'overdue');
            const matchesSearch = task.title
                .toLowerCase().includes(search.toLowerCase());
            return matchesFilter && matchesSearch;
        });

        const sorted = [...result].sort((a, b) => {
            if (sortBy === 'due') {
                if (!a.dueDate && !b.dueDate) return b.createdAt - a.createdAt;
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;
                return new Date(a.dueDate) - new Date(b.dueDate);
            }
            if (sortBy === 'priority') {
                const diff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
                return diff !== 0 ? diff : b.createdAt - a.createdAt;
            }
            return b.createdAt - a.createdAt;
        });

        return sorted;
    }, [tasks, filter, search, sortBy]);

    return (
        <main className="container">
            <h1>Мои задачи</h1>
            <TaskForm />
            <input
                className="search"
                type="text"
                placeholder="Поиск задач"
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <div className="toolbar">
                <div className="filters">
                    <button
                        className={filter === 'all' ? 'active' : ''}
                        onClick={() => setFilter('all')}
                    >Все</button>
                    <button
                        className={filter === 'active' ? 'active' : ''}
                        onClick={() => setFilter('active')}
                    >Активные</button>
                    <button
                        className={filter === 'completed' ? 'active' : ''}
                        onClick={() => setFilter('completed')}
                    >Выполненные</button>
                    <button
                        className={filter === 'overdue' ? 'active' : ''}
                        onClick={() => setFilter('overdue')}
                    >Просроченные</button>
                </div>

                <select
                    className="sort-select"
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    title="Сортировка"
                >
                    <option value="created">По дате создания</option>
                    <option value="due">По сроку</option>
                    <option value="priority">По приоритету</option>
                </select>
            </div>

            <TaskList tasks={filteredTasks} />
        </main>
    );
}

export default Home;