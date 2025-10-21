import { useState } from "react"

function EditTodoForm({ editTodo, task }) {
    const [value, setValue] = useState(task.task);

    function handleSubmit(e) {
        e.preventDefault();
        // if (!value) return;
        editTodo(value, task.id);
        setValue('');
    }


    return (
        <form className="EditTodoForm" onSubmit={handleSubmit}>
            <input
                type="text"
                value={value}
                className="todo-input"
                placeholder="Update Task?"
                onChange={(e) => setValue(e.target.value)}
            />
            <button type="submit" className="todo-btn">Update Task</button>
        </form>
    )
}

export default EditTodoForm
