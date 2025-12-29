import React, { useState } from 'react'
import Sidebar from './Sidebar'
import { toast } from 'sonner'

export default function Dashboard() {
  const User = JSON.parse(localStorage.getItem("auth"))
  const [edit, setEdit] = useState(false)
  const [editUser, setEditUser] = useState(User)
  function handleEdit(e) {
    e.preventDefault()
    setEdit(true)
  }
  async function handleUpdate(e) {
    e.preventDefault()
    try {
      const res = await fetch(`http://localhost:3000/${User.id}`, {
        method: "PUT",
        headers: {
          "constent-type": "application/json"
        },
        body: JSON.stringify(editUser)
      })
      if (res.status === 200) {
        toast.success("User updated successfully")
        setEdit(false)
      }
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div className='flex'>

      <Sidebar />

      <div className='bg-gray-100 w-screen flex flex-col md:flex-row'>
        <div className='p-4 w-full md:w-1/3'>
          <form className='bg-white  p-4 space-y-2' >
            <h1 className='font-semibold mb-3 text-xl'>
              User Profile
            </h1>
            <div>
              <label htmlFor="" className='mb-2'>Username</label>
              <input type="text" className='border p-2 w-full rounded'
                name="name"
                id='name'
                disabled={!edit}
                value={editUser.name}
                onChange={(e) => setEdit({ ...editUser, name: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="" className='mb-2'>Email</label>
              <input type="email" className='border p-2 w-full rounded'
                name="email"
                id='email'
                disabled={!edit}
                value={editUser.email}
                onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}

              />
            </div>
            {
              edit && <div>
                <label htmlFor='' className='mb-2'>Password</label>
                <input type="password" className='border p-2 w-full rounded'
                  disabled={!edit}
                  autoComplete='off'
                  onChange={(e) => setEditUser({ ...editUser, password: e.target.value })}
                  placeholder='Enter Password (optional)' />
              </div>
            }
            <div>
              {
                edit
                  ? <div className='space-x-1 flex'>
                    <button className='bg-green-700 md:w-full text-white py-2 px-5 rounded mt-3'
                      onClick={handleUpdate}>Save</button>

                    <button className='bg-amber-700 text-white
                  md:w-full py-2 px-5 rounded mt-3'>Cancel</button>

                  </div>
                  : <button className='bg-amber-700 text-white py-2 px-5 rounded mt-3'
                    onClick={handleEdit}>
                    Edit Profile

                  </button>
              }
            </div>
          </form>
        </div>
      </div>
    </div>



  )
}
