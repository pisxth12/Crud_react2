// import React, { useState } from 'react'

// const App = () => {
//   const [name ,  setName] = useState("")
//   const [gender , setGender] = useState("")
//   const [items  ,  setItems] = useState([])
//   const [editingIndex , setEditingIndex] = useState(null)




//   const handleAddorUpadte=()=>{
//     if(name.trim()=== "" || gender.trim()==="") return;
    
//     if(editingIndex !==null){
//       const newItems =  [...items]
//       newItems[editingIndex] = {name ,  gender};
//       setItems(newItems)
//       setEditingIndex(null)

//     }else{
//       setItems([...items,{name , gender}]);
//     }
//     setGender("")
//     setName("")
//   }

//   function handleCancel(){
//     setGender("")
//     setName("");
//     setEditingIndex(null)
//   }
//   function handleDelete(index){
//     const newItems =  items.filter((_,i)=> i !== index);
//     setItems(newItems)
//   }

//   function handleEdit(index){
//     setEditingIndex(index)
//     setName(items[index].name);
//     setGender(items[index].gender)
    
//   }


//   return (
//     <div className='container'>
//       <div className="input-content">
//         <label htmlFor="name" >Name</label>
//         <input type="text" value={name} onChange={(e)=>setName(e.target.value)} required/>
//       </div>


//       <div className="input-content">
//         <label htmlFor="gender">Gender</label>
//         <input type="text" value={gender} onChange={(e)=> setGender(e.target.value)} required/>
//       </div>


//       <div style={{ display:"flex",  gap: "10px"}} className="btn-content">
//         <button onClick={handleAddorUpadte}>{editingIndex !==  null?  "Update" : "Add"}</button>
//         <button  onClick={handleCancel}>Cancel</button>
//       </div>


//       <div className="result">
//         <ul>
//           {items.map((items ,index)=>(

//             <li key={index}>
//               Name : {items.name}
//               <br />
//               Gender : {items.gender}
//               <button onClick={()=>handleDelete(index)} >Delete</button>
//               <button onClick={()=>handleEdit(index)}>Edit</button>
//               <hr />

              
//             </li>

//           ))}
//         </ul>

//       </div>


//     </div>
//   )
// }

// export default App


import React, { useState } from 'react'

const App = () => {
  const [id , setId] = useState("");
  const [name,setName] = useState("");
  const [gender, setGender] = useState("")
  const [items, setItems] = useState([]);
  const [editIndex , setEditIndex] = useState(null);

  const handleArrorUpdate = ()=>{
    if( !id.trim() ||name.trim() === "" || gender.trim()==="")return;

    if(editIndex !==null){
      const newItem = [...items];
      newItem[editIndex] = {id ,name , gender}
      setItems(newItem);
      setEditIndex(null);
    }else{
      setItems([...items,{id,name, gender}])
    }
    setName("")
    setGender("")
    setId("")
  }
  
  const handleCancel=()=>{
    setId("")
    setName("")
    setGender("")
    setEditIndex(null)

  }

  const handleEdit=(index)=>{
    setEditIndex(index)
    setId(items[index].id);
    setName(items[index].name)
    setGender(items[index].gender)
  }

  const handleDelete =(index)=>{
    const newItems = items.filter((_,i)=> i !==index);
    setItems(newItems);
  }

  const handleDelete2=()=>{
    const newItems =  [...items.slice(0 , index) , ...items.slice(index+1)]
    setItems(newItems) 
  }
  const handleDelete3=()=>{
    const newItems = [...items]
    newItems.splice(index,1);;
    setItems(newItems);
  }
  

 
  return (
    <div>
      <div className="container">
        <input type="text" placeholder='Id..' value={id} onChange={e=>setId(e.target.value)} />
        <input type="text" placeholder='name' value={name} onChange={e=>setName(e.target.value)}/>
        <input type="text" placeholder='gender' value={gender} onChange={e=>setGender(e.target.value)}/>
        <button onClick={handleArrorUpdate}>{editIndex !==null ? "Update" : "Add"}</button>
        <button onClick={handleCancel}> Cancel</button>
      </div>
      <div className="result">
        <ul>
          {items.map((item , index)=>(
            <li key={item.id}>
              Id : {item.id} ,
              Name : {item.name} ,
              Gender : {item.gender}
              <button onClick={e=>handleEdit(index)}>Edit</button>
              <button onClick={e=>handleDelete(index)}>Delelte</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
