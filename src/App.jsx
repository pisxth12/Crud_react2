import React, { useState } from 'react'

const App = () => {
  const [name ,  setName] = useState("")
  const [gender , setGender] = useState("")
  const [items  ,  setItems] = useState([])
  const [editingIndex , setEditingIndex] = useState(null)




  const handleAddorUpadte=()=>{
    if(name.trim()=== "" || gender.trim()==="") return;
    
    if(editingIndex !==null){
      const newItems =  [...items]
      newItems[editingIndex] = {name ,  gender};
      setItems(newItems)
      setEditingIndex(null)

    }else{
      setItems([...items,{name , gender}]);
    }
    setGender("")
    setName("")
  }

  function handleCancel(){
    setGender("")
    setName("");
  }
  function handleDelete(index){
    const newItems =  items.filter((_,i)=> i !== index);
    setItems(newItems)
  }

  function handleEdit(index){
    setEditingIndex(index)
    setName(items[index].name);
    setGender(items[index].gender)
    
  }


  return (
    <div className='container'>
      <div className="input-content">
        <label htmlFor="name" >Name</label>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
      </div>


      <div className="input-content">
        <label htmlFor="gender">Gender</label>
        <input type="text" value={gender} onChange={(e)=> setGender(e.target.value)} required/>
      </div>


      <div style={{ display:"flex",  gap: "10px"}} className="btn-content">
        <button onClick={handleAddorUpadte}>{editingIndex !==  null?  "Update" : "Add"}</button>
        <button  onClick={handleCancel}>Cancel</button>
      </div>


      <div className="result">
        <ul>
          {items.map((item ,index)=>(

            <li key={index}>
              Name : {item.name}
              <br />
              Gender : {item.gender}
              <button onClick={()=>handleDelete(index)} >Delete</button>
              <button onClick={()=>handleEdit(index)}>Edit</button>
              <hr />

              
            </li>

          ))}
        </ul>

      </div>


    </div>
  )
}

export default App
