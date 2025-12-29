import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

export default function Logout() {
    const navigate = useNavigate()
    function logout() {
        localStorage.removeItem('auth')
        toast.success('logout successfully')
    setTimeout(()=>{
        navigate('/login')
    },1000)
    }

    useEffect(()=>{
        logout()
    },[])
  return (
    <div>
    
    </div>
  )
}
