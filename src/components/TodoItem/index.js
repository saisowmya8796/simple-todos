import {useState} from 'react'

import './index.css'

const TodoItem = props => {
  const {todoDetails, deleteTodo, toggleComplete, updateTitle} = props
  const {id, title, isCompleted} = todoDetails

  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(title)

  const onEdit = () => {
    setEditText(title)
    setIsEditing(true)
  }

  const onSave = () => {
    updateTitle(id, editText)
    setIsEditing(false)
  }
  return (
    <li className="todo-item">
      <div className="todo-left">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => toggleComplete(id)}
        />

        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={event => setEditText(event.target.value)}
            className="edit-input"
          />
        ) : (
          <p className={`todo-text ${isCompleted ? 'completed' : ''}`}>
            {title}
          </p>
        )}
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <button type="button" className="todo-btn" onClick={onSave}>
            Save
          </button>
        ) : (
          <button type="button" className="todo-btn" onClick={onEdit}>
            Edit
          </button>
        )}

        <button
          className="delete-button"
          type="button"
          onClick={() => deleteTodo(id)}
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
