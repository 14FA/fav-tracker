function CompletedTasks({ tasks, toggleComplete, deleteTask }) {
    const completedTasks = tasks.filter(task => task.completed);

    return (
        <div>
            <h1>Completed Tasks</h1>

            {completedTasks.length === 0 ? (
                <p>No completed tasks yet</p>
            ) : (
                <ul>
                    {completedTasks.map(task => (
                        <li key={task.id} className="completed">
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

export default CompletedTasks;