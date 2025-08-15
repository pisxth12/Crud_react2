import React from 'react'

const List = ({id,  task  , isComplete}) => {
   
  return (
    <div>
        <h1>Id : {id}</h1>
        <h1>Task : {task}</h1>
        <h1>Status : {isComplete ? "Complete":"Not Completed"}</h1>
        <hr />
        <br />
        <hr />
      
    </div>
  )
}

export default List
