import { useTasks } from "../context/TaskContext";
import TaskList from '../components/TaskList';

function Favorites() {
    const { tasks } = useTasks();
    const favorites = tasks.filter(task => task.favorite);

    return (
        <main className="container">
            <h1>Избранное</h1>
            <p className="subtitle">
                {favorites.length > 0
                    ? `Важных задач: ${favorites.length}`
                    : 'Отмечайте звёздочкой задачи, чтобы они появились здесь'}
            </p>
            <TaskList
                tasks={favorites}
                emptyMessage="В избранном пока пусто"
            />
        </main>
    );
}

export default Favorites;