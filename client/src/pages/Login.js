import React,{useState,useEffect} from 'react'
import '@ant-design/v5-patch-for-react-19';
import {Form,Input,message} from 'antd'
import { Link,useNavigate } from 'react-router-dom';
import axios from "axios";
import Spinner from '../components/Spinner';
import "./login.css"
 //import { LockOutlined, MailOutlined, UserOutlined } from "@ant-design/icons";
 import { toast } from 'react-toastify';



const Login = () => {
       const navigate=useNavigate()
        const [loading,setLoading]=useState(false)
        const submitHandler= async(values)=>{
          try{
            setLoading(true);
             const {data}=await axios.post("/users/login",values)
             setLoading(false)
             toast.success("Login Successful");
            
            localStorage.setItem("user", JSON.stringify({ ...data.user, password: '' }));

            setLoading(false);
            navigate("/")
      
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
     <div className='login-page'>
            {loading && <Spinner/>}
            <div className='register-left'>
        <h1>Track Your Expenses & Income</h1>
        <p>Manage your finances efficiently with insightful analytics.</p>
      </div>
            <div className='login-container' style={{ marginRight: '60px' }}>
           <Form layout="vertical" onFinish={submitHandler} className='login-form'>
            <h1><b>Login Form</b></h1>
            <Form.Item label={<span style={{ color: 'white', fontFamily: 'Georgia, serif' }}>Name</span>} name="name">
              <Input  />
            </Form.Item>
            <Form.Item label={<span style={{ color: 'white', fontFamily: 'Georgia, serif' }}>Email</span>} name="email">
              <Input />
            </Form.Item>
            <Form.Item label={<span style={{ color: 'white', fontFamily: 'Georgia, serif' }}>Password</span>} name="password">
              <Input/>
            </Form.Item>
            <div className='d-flex justify-content-between'>
              <Link to="/register">Not a User?Click here to Register</Link>
              </div><div>
              <button className='my-2'>Login</button>
            </div>
    
           </Form>
        </div>
        </div>


      
    </>
  )
}

export default Login

