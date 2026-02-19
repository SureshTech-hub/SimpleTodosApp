// Write your code here
import './index.css'

const TodoItem = props => {
  const {todos, onDeleteTodoList} = props
  const {title, id} = todos

  const onClickDelete = () => {
    onDeleteTodoList(id)
  }

  return (
    <li className="list-items">
      <p className="todo-title">{title}</p>
      <button type="button" className="delete-button" onClick={onClickDelete}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
