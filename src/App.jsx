import { useState, useEffect } from 'react';

import './App.css';

 function App() {

  const [students, setStudents] = useState(() => {

     const saveStudents = localStorage.getItem('students');


    if (saveStudents) {
      return JSON.parse(saveStudents)
    }

    return [];


  });



  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students])

  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState('');
  const [age, setAge] = useState('');


  const emptyValue = () => {
    if(name === '' || age === '') {
      alert('The input is empty')
      return false;
    }

    return true;
  }


  const [search, setSearch] = useState('');




function addStudents(e) {
  e.preventDefault();

  if (emptyValue() === false) {
    return;
  }

  if (editingId !== null) {

    const updatedStudents = students.map(student => {
      if (student.id === editingId) {
        return {
          ...student,
          name: name,
          age: age
        };
      } else {
        return student;
      }
    });

    setStudents(updatedStudents);
    setEditingId(null);

  } else {

    const newStudent = {
      id: Date.now(),
      name: name,
      age: age
    };

    setStudents([...students, newStudent]);

  }

  setName('');
  setAge('');
}


const filteredStudent = students.filter(student => 
  student.name.toLowerCase().includes(search.toLowerCase())
)

  function deleteStudents(id) {
      setStudents(students.filter(student => student.id !== id))
    }

    function editStudent(id) {
      const student = students.find(student => student.id === id);


      setEditingId(student.id);
      setName(student.name);
      setAge(student.age);
    }



  return (
    <div className='app-container'>
      <h1 className='main-heading'>Student Management System</h1>
      <h2 className='student-count'>Total number of Student(s): {students.length}</h2>

      <input
      className='search-input'
      type='text'
      placeholder='Search Students...'
      value={search}
      onChange={(e) => setSearch(e.target.value)
      }
      />

      <form className='student-form' onSubmit={addStudents}>
        <input
        className='student-input'
        type='text'
        placeholder='Enter Student Name'
        value={name}
        onChange={(e) => setName(e.target.value)}
        />

        <input
        className='student-input'
        type='number'
        placeholder='Enter Student Age'
        value={age}
        onChange={(e) => setAge(e.target.value)}
        />

        <button className='submit-btn' type='submit'>
  {editingId !== null ? 'Update Student' : 'Add Student'}
    </button>
      </form>


      {filteredStudent.map(({id, name, age}) => (
        <div className='student-card' key={id}>
          <h2>{name}</h2>
          <p>{age}</p>
          <button className='delete-btn' onClick={() => deleteStudents(id)}>Delete</button>
          <button className='edit-btn' onClick={() => editStudent(id)}>Edit</button>
        </div>
      ))}
    </div>
  )
 }

 export default App;
