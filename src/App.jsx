import { useState } from "react"
import Navbar from "./components/Navbar"
import Form from "./components/Form"
import ListGroup from "./components/ListGroup"

const App =()=>{
 const [todos,setTodos]=useState([
  {id:1,text:"aa"},
  {
    id:2,text:"bb"
  }
 ])

const[edit,setEdit]= useState({
  todo:{},
  isEdit:false
})


const editTodo =(todo)=>{
setEdit({todo:todo,
  isEdit:true
})
}






const addTodo =(text)=>{
 setTodos([{id:crypto.randomUUID(),text:text},...todos])
}









 
//removetodo
const removeTodo=(id)=>{
  setTodos(todos.filter(item=>{
    if(item.id !== id){
      return item
    }
  }))
}


  // let count = 0
  const[count,steCount]=useState(0)

  const increaseCount =()=>{

    // steCount(count+1)
    // // count = count + 1

    // // console.log(count)
    if (count<10) {
      steCount(count+1)
      
    }
    else{
      steCount(0)
    }
  }

  const[counts,steCounts] = useState(10)
  const decreaseCount =()=>{
   if (counts>0) {
     steCounts(counts-1)
    
   }
   else{
     steCounts(10)
   }
  }
const [theme,setheme]=useState(false)
const changetheme =()=>{
  if (theme) {
    setheme(false)
    
    
  }
  else{
    setheme(true)
  }
}

const updateTodo=(updatedTodo)=>{
setTodos(todos.map(item=>{
   if (item.id===updatedTodo.id) 
{return updatedTodo
  
 }else{

  return item
 }
}))
setEdit({todo:{},isEdit:false})
}
  return(
<t>
<Navbar />

<div style={{backgroundColor:theme ?"gray" :"white" }} className="container">
  <h3>{counts}</h3>
  <h3>{count}</h3>

  {/* <span>{count}</span>
  <span>{counts}</span> */}
  <button className="dnc" onClick={()=>decreaseCount()}>decrease Count</button>
  <button className="inc" onClick={() => increaseCount()}>increase Count</button>
  <button className="cng" onClick={()=>changetheme()}>CHANGE THEME</button>
<Form  addTodo={addTodo} edit={edit} updateTodo={updateTodo}/>
<ListGroup todos={todos} removeTodo={removeTodo} editTodo={editTodo} />

</div>



</t>
  )
}



export default App