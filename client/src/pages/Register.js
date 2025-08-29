import React,{useState,useEffect} from 'react'
import '@ant-design/v5-patch-for-react-19';
import {Form,Input,message} from 'antd'
import { Link, useNavigate } from 'react-router-dom';
import axios from "axios";
import Spinner from '../components/Spinner';
import "./register.css"
import { toast } from 'react-toastify';



const Register = () => {
  const navigate=useNavigate()
  const [loading,setLoading]=useState(false)
  const submitHandler=async(values)=>{
    try{
      setLoading(true);
      await axios.post("/users/register",values)
       toast.success("Registration Successful");
      setLoading(false);
      navigate("/login")

    }
    catch(error){
        setLoading(false)
        toast.error("Invalid Username or Password");
    }
    
  };
  //prevent for login user
  useEffect(()=>{
    if(localStorage.getItem("user")){
      navigate("/")
    }
  },[navigate]);
  return (
    <>
    <div className='register-page'>
      {loading && <Spinner/>}
      <div className='register-left'>
        <h1>Track Your Expenses & Income</h1>
        <p>Manage your finances efficiently with insightful analytics.</p>
      </div>
      <div className='register-container' style={{ marginRight: '60px' }}>
       <Form layout="vertical" onFinish={submitHandler} className='register-form'>
        <h1>Register Form</h1>
        <Form.Item label={<span style={{ color: 'white', fontFamily: 'Georgia, serif' }}>Name</span>} name="name">
          <Input/>
        </Form.Item>
        <Form.Item label={<span style={{ color: 'white', fontFamily: 'Georgia, serif' }}>Email</span>} name="email">
          <Input/>
        </Form.Item>
        <Form.Item label={<span style={{ color: 'white', fontFamily: 'Georgia, serif' }}>Password</span>} name="password">
          <Input/>
        </Form.Item>
        <div className='d-flex justify-content-between'>
          <Link to="/login">Already Register?Click here to Login</Link>
          <button className='my-2'>Register</button>
        </div>

       </Form>
    </div>
    </div>
      
    </>
  );
};

export default Register
