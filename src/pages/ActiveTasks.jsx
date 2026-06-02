function ActiveTasks({ tasks, toggleComplete, deleteTask }) {
    const activeTasks = tasks.filter(task => !task.completed);

    return (
        <div>
            <h1>Active Tasks</h1>

            {activeTasks.length === 0 ? (
                <p>No active tasks 🎉</p>
            ) : (
                <ul>
                    {activeTasks.map(task => (
                        <li key={task.id}>
                            <span onClick={() => toggleComplete(task.id)}>
                                {task.text} - {task.priority}
                            </span>

                            <button onClick={() => deleteTask(task.id)}>
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ActiveTasks;