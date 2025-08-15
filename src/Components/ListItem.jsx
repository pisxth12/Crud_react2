import React from 'react';

export default function ListItem({ id, task, isComplete }) {
  return (
    <li>
      <h3>Id: {id}</h3>
      <p>Task: {task}</p>
      <span>Status: {isComplete ? "Completed" : "In Process"}</span>
      <hr />
    </li>
  );
}
