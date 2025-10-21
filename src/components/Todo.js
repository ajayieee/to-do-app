import { faPenToSquare } from "@fortawesome/free-regular-svg-icons"
import { faTrash } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

function Todo({ task, toggleComplete, deleteTodo,editTodo }) {
    console.log(task)
    return (
        <div className="Todo">
            <p onClick={() => toggleComplete(task.id)} className={`${task.completed ? 'completed' : ''}`}>{task.task}</p>
            <div>
                <FontAwesomeIcon icon={faPenToSquare} className='edit-icon' onClick={() => editTodo(task.id)} />
                <FontAwesomeIcon icon={faTrash}
                className='delete-icon' onClick={() => deleteTodo(task.id)} />
            </div>
        </div>
    )
}

export default Todo
