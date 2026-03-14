import React, { useState } from "react";

function StudentManager() {

const initialStudents = [
{ id:1, name:"Rahul", course:"Java"},
{ id:2, name:"Priya", course:"React"},
{ id:3, name:"Amit", course:"Python"},
{ id:4, name:"Sneha", course:"C++"},
{ id:5, name:"Arjun", course:"NodeJS"}
];

const [students,setStudents] = useState(initialStudents);

const [newStudent,setNewStudent] = useState({
id:"",
name:"",
course:""
});

const handleChange=(e)=>{
setNewStudent({
...newStudent,
[e.target.name]:e.target.value
});
};

const addStudent=()=>{
setStudents([...students,newStudent]);

setNewStudent({
id:"",
name:"",
course:""
});
};

const deleteStudent=(id)=>{
setStudents(students.filter(s=>s.id!==id));
};

return(
<div>

<h2>Student Manager</h2>

<input name="id" placeholder="ID" value={newStudent.id} onChange={handleChange}/>
<input name="name" placeholder="Name" value={newStudent.name} onChange={handleChange}/>
<input name="course" placeholder="Course" value={newStudent.course} onChange={handleChange}/>

<button onClick={addStudent}>Add Student</button>

{students.length===0 ? (
<p>No students available</p>
) : (

<table border="1">
<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Course</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{students.map((s)=>(
<tr key={s.id}>
<td>{s.id}</td>
<td>{s.name}</td>
<td>{s.course}</td>
<td>
<button onClick={()=>deleteStudent(s.id)}>Delete</button>
</td>
</tr>
))}

</tbody>
</table>

)}

</div>
);
}

export default StudentManager;