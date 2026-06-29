import React from 'react';
import { getTasks } from '../lib/tasks';
import TasksCard from '../componenets/TasksCard';

const TasksPage = async () => {
    const { tasks } = await getTasks();
    return (
        <div>
            <h1> Tasks: {tasks.length}</h1>
            <div>
                {
                    tasks.map(task => <TasksCard key={task.id} task={task}></TasksCard>)
                }
            </div>
        </div>
    );
};

export default TasksPage;