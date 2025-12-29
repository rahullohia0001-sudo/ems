import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { toast } from 'sonner'

export default function Employees() {
  const [formData, setFormData]= useState({
    name:"", email:"", city:"", designation:""
  })

  const[employees, setEmployees]= useState([])
  function handleChange(e){
    setFormData({...formData,[e.target.name]:e.target.value})
  }

 async function getEmployees(){
    try {
  const res = await fetch(`http://localhost:3000/employees`)
  const data = await res.json()
  // console.log(data)
  setEmployees(data)
      
    } catch (error) {
      console.log(error)
      
    }

  }
 async function handleSubmit(e){
  e.preventDefault()
    try {
    const res = await fetch(`http://localhost:3000/employees`,{
        method:"POST",
        headers:{
          "content-type":"application/json"
        },
        body:JSON.stringify(formData)
      })
      if(res.status===201)
      {
        toast.success(`${formData.name} added successfully!`)
        getEmployees()
      }
      
      
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    getEmployees()
  },[]
  )
  return (
    <div className='flex'>
     <div>
      <Sidebar/>
     </div>
<div className='bg-gray-100 w-screen flex flex-col md:flex-row'>
        <div className='p-4 w-full md:w-1/3'>
          <form className='bg-white  p-4 space-y-2' onSubmit={handleSubmit}>
            <h1 className='font-semibold mb-3 text-xl'>Add Employee</h1>
            <div>
              <input type="text" className='border p-2 w-full rounded'
                placeholder='name'
                name='name'
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <input type="email" className='border p-2 w-full rounded'
                placeholder='email'
                name='email'
                value={formData.email}
                onChange={handleChange}
                />
                
            </div>

              <div>
                <input type="text" className='border p-2 w-full rounded'
                  placeholder='city'
                  name='city'
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>

              <div>
                <input type="text" className='border p-2 w-full rounded'
                  placeholder='designation'
                  name='designation'
                  value={formData.designation}
                  onChange={handleChange}
                />
              </div>
            
            <button className='bg-gray-600 p-2 w-full rounded text-white
            hover:bg-gray-700 hover:cursor-pointer font-semibold
            '>
              Submit</button>
            
          </form>
        </div>
        <div className='w-full md:w-2/3'>
          <div className='p-4'>
            <table className='border w-full bg-white'>
               <thead>
                <tr className='bg-gray-50 text-left'>
                  <th className='p-2'>Name</th>
                  <th className='p-2'>Email</th>
                  <th className='p-2'>City</th>
                  <th className='p-2'>Designation</th>
                  <th className='p-2'>Actions</th>
                </tr>
               </thead>
               <tbody>
               {
                employees.map((emp,i)=> <tr key={i}>
                  <td className='p-2'>{emp?.name}</td>
                  <td className='p-2'>{emp?.email}</td>
                  <td className='p-2'>{emp?.city}</td>
                  <td className='p-2'>{emp?.designation}</td>
                  <td className='p-2 space-x-1 flex flex-col space-y-1 md:space-y-0  md:flex-row'>
                    <button className='bg-teal-600 hover:cursor-pointer hover:bg-teal-700 text-white font-semibold px-5 py-1 rounded'>
                      Edit</button>
                    <button className='bg-red-600 hover:cursor-pointer hover:bg-red-700 text-white font-semibold px-5 py-1 rounded'>Delete</button>
                  </td>
                </tr>)
               }
               </tbody>
            </table>
          </div>
        </div>
      </div>
     <div></div>
    </div>
  )
}
