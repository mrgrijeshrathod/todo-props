import { FaTrashAlt } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";

const ListItem =({todo,removeTodo,editTodo})=>{




return(
    <li className="list-group-item">

  <div>  
  <p>id:{todo.id}</p>
  <h2>{todo.text}</h2>
  </div>
  <div>
    <button className="edit-btn" onClick={()=>editTodo(todo)}><FaRegEdit /></button>
    <button onClick={()=>removeTodo(todo.id)} className="del-btn"><FaTrashAlt /></button>
  </div>
</li>
)
}
export default ListItem