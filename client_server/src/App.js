import { useEffect, useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';


const API = "http://localhost:4000"
function App() {

  const [people,setPeople] = useState([]);
  const [form,setForm] = useState({name:"" , age:"",email: "",department:"",phone:"",address:"",year:""});
  const [editId,setEditId] = useState(null);
  const [editForm,setEditForm] = useState({name:"", age:"",email: "",department:"",phone:"",address:"",year:""});

  async function load()
  {
    const res= await axios.get(`${API}/`)
    setPeople(res.data);
  }
  useEffect(() => {
    load();
  },[]
)
  //create user
  async function addPerson(e){
    e.preventDefault();
    if(!form.name || !form.age || !form.email || !form.department || !form.phone || !form.address || !form.year) return alert("Enter Name and Age");

    const res = await axios.post(`${API}/`, {
      name:form.name,
      age: Number(form.age),
      email: form.email,
      department: form.department,
      phone: Number(form.phone),
      address: form.address,
      year: Number(form.year)
    });
    setPeople([...people, res.data]);
    setForm({name:"", age:"",email: "",department:"",phone:"",address:"",year:""});
  }

  function startEdit(p){
    setEditId(p._id);
    setEditForm({name: p.name, age: String(p.age),email: p.email,department: p.department,phone: String(p.phone),address: p.address,year: String(p.year)});
  }

  async function saveEdit(id) {
    const res = await axios.put(`${API}/${id}`, {
      name: editForm.name,
      age: Number(editForm.age),
      email: editForm.email,
      department: editForm.department,
      phone: Number(editForm.phone),
      address: editForm.address,
      year: Number(editForm.year)
    });

    setPeople(people.map(p => (p._id === id ? res.data : p)));
    setEditId(null);
    
  }

  function cancelEdit(){
    setEditId(null);
  }

  async function remove(id) {
    await axios.delete(`${API}/${id}`);
    setPeople(people.filter(p => p._id !== id));
    
  }

  return (
    <div className='container mt-5'>
      <div className='row justify-content-center'>
        <div className='col-md-6'>
          <center><h1>BIT STUDENT LIST</h1></center>
          <hr/>
            <form onSubmit={addPerson}>
              <input type='text' className='form-control mt-3' placeholder='Enter your name' value={form.name} onChange={(e) =>setForm({...form,name: e.target.value})} required/>
              <input type='number' className='form-control mt-3' placeholder='Enter your age' value={form.age} onChange={(e) => setForm({...form,age: e.target.value})} required/>
              <input type='text' className='form-control mt-3' placeholder='Enter your email' value={form.email} onChange={(e) => setForm({...form,email: e.target.value})} required/>
              <input type='text' className='form-control mt-3' placeholder='Enter your department' value={form.department} onChange={(e) => setForm({...form,department: e.target.value})} required/>
              <input type='number' className='form-control mt-3' placeholder='Enter your phone no.' value={form.phone} onChange={(e) => setForm({...form,phone: e.target.value})} required/>
              <input type='text' className='form-control mt-3' placeholder='Enter your address' value={form.address} onChange={(e) => setForm({...form,address: e.target.value})} required/>
              <input type='number' className='form-control mt-3' placeholder='Enter your Year' value={form.year} onChange={(e) => setForm({...form,year: e.target.value})} required/>
              <button className='btn btn-success mt-3 w-100'>Create</button>
            </form>
        </div>
      </div>
      <div className='row mt-5'>
        <div className='col'>
          <h3 className='mb-5'>Student List</h3>
          {people.length ===0? (
            <p>No Students Found</p>
          ) : (
            <table className='table table-bordered table-striped'>
              <thead className='table-dark'>
                <tr>
                  <td>Name</td>
                  <td>Age</td>
                  <td>Email</td>
                  <td>Department</td>
                  <td>Phone</td>
                  <td>Address</td>
                  <td>Year</td>
                  <td style={{width: "200px"}}>Action</td>
                </tr>
              </thead>
              <tbody>
                {people.map(p => (
                  <tr key={p._id}>
                    {editId === p._id?(
                      <>
                      <td>
                        <input className='form-control' value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})}/>
                      </td>
                      <td>
                        <input className='form-control' value={editForm.age} onChange={(e) => setEditForm({...editForm, age: e.target.value})}/>
                      </td>
                      <td>
                        <input className='form-control' value={editForm.email} onChange={(e) => setEditForm({...editForm, email: e.target.value})}/>
                      </td>
                      <td>
                        <input className='form-control' value={editForm.department} onChange={(e) => setEditForm({...editForm, department: e.target.value})}/>
                      </td>
                      <td>
                        <input className='form-control' value={editForm.phone} onChange={(e) => setEditForm({...editForm, phone: e.target.value})}/>
                      </td>
                      <td>
                        <input className='form-control' value={editForm.address} onChange={(e) => setEditForm({...editForm, address: e.target.value})}/>
                      </td>
                      <td>
                        <input className='form-control' value={editForm.year} onChange={(e) => setEditForm({...editForm, year: e.target.value})}/>
                      </td>
                      <td>
                      <button onClick={() => saveEdit(p._id)} className='btn btn-success btn-sm me-2'>Save</button>
                      <button onClick={cancelEdit} className='btn btn-secondary btn-sm'>Cancel</button>
                      </td>
                      </>
                    ):(
                      <>
                        <td>{p.name}</td>
                        <td>{p.age}</td>
                        <td>{p.email}</td>
                        <td>{p.department}</td>
                        <td>{p.phone}</td>
                        <td>{p.address}</td>
                        <td>{p.year}</td>
                        <td>
                        <button onClick={() => startEdit(p)} className='btn btn-info m-1'>Edit</button>
                        <button className='btn btn-danger' onClick={() => remove(p._id)}>Delete</button>
                        </td>
                      </>
                    )
                  }                      
                  </tr>
                )
                )}
              </tbody>
            </table>
          )
          }
        </div>
      </div>
    </div>
  );
}

export default App;
