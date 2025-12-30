import {Component} from 'react'

import TodoItem from '../TodoItem'

import './index.css'

const initialTodosList = [
  {id: 1, title: 'Book the ticket for today evening', isCompleted: false},
  {id: 2, title: 'Rent the movie for tomorrow movie night', isCompleted: false},
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
    isCompleted: false,
  },
  {id: 4, title: 'Drop the parcel at Bloomingdale', isCompleted: false},
  {id: 5, title: 'Order fruits on Big Basket', isCompleted: false},
  {id: 6, title: 'Fix the production issue', isCompleted: false},
  {id: 7, title: 'Confirm my slot for Saturday Night', isCompleted: false},
  {id: 8, title: 'Get essentials for Sunday car wash', isCompleted: false},
]

class SimpleTodos extends Component {
  state = {
    todosList: initialTodosList,
    inputValue: '',
  }

  onChangeInput = event => {
    this.setState({inputValue: event.target.value})
  }

  addTodo = () => {
    const {todosList, inputValue} = this.state
    if (inputValue.trim() === '') {
      return
    }

    const parts = inputValue.trim().split(' ')
    const lastPart = parts[parts.length - 1]
    const count = parseInt(lastPart)

    const newTodos = []

    if (!Number.isNaN(count)) {
      const title = parts.slice(0, parts.length - 1).join(' ')
      for (let i = 0; i < count; i += 1) {
        newTodos.push({
          id: Date.now() + i,
          title,
          isCompleted: false,
        })
      }
    } else {
      newTodos.push({
        id: Date.now(),
        title: inputValue,
        isCompleted: false,
      })
    }

    this.setState({
      todosList: [...todosList, ...newTodos],
      inputValue: '',
    })
  }

  deleteTodo = id => {
    const {todosList} = this.state
    const updatedTodosList = todosList.filter(eachTodo => eachTodo.id !== id)

    this.setState({todosList: updatedTodosList})
  }

  toggleComplete = id => {
    this.setState(prev => ({
      todosList: prev.todosList.map(todo =>
        todo.id === id ? {...todo, isCompleted: !todo.isCompleted} : todo,
      ),
    }))
  }

  updateTitle = (id, newTitle) => {
    this.setState(prev => ({
      todosList: prev.todosList.map(todo =>
        todo.id === id ? {...todo, title: newTitle} : todo,
      ),
    }))
  }

  render() {
    const {todosList, inputValue} = this.state

    return (
      <div className="app-container">
        <div className="simple-todos-container">
          <h1 className="heading">Simple Todos</h1>

          <div className="input-container">
            <div className="input-container-inner">
              <input
                type="text"
                value={inputValue}
                onChange={this.onChangeInput}
                placeholder="Enter todo"
                className="todo-input"
              />
              <button type="button" className="add-btn" onClick={this.addTodo}>
                Add
              </button>
            </div>
          </div>

          {todosList.length === 0 && (
            <p className="empty-text">No todos yet. Add one above.</p>
          )}

          <ul className="todos-list">
            {todosList.map(eachTodoItem => (
              <TodoItem
                key={eachTodoItem.id}
                todoDetails={eachTodoItem}
                deleteTodo={this.deleteTodo}
                toggleComplete={this.toggleComplete}
                updateTitle={this.updateTitle}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
