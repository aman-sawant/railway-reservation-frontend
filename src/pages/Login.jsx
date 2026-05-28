import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){
    const navigate=useNavigate();
    const [loginForm,setLoginForm]=useState({
        email:"",
        password:""
    });

    const handleChange=(e)=>{
        setLoginForm({...loginForm,[e.target.name]:e.target.value})
    }
    const handleLogin=async (e)=>{
        e.preventDefault();
        try{
            const response=await fetch(
                "http://localhost:8080/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(loginForm)
                }
            );
            if(!response.ok){
                alert("Invalid Credentials");
            }
            const data=await response.json();
            localStorage.setItem("token",data.token);
            navigate("/dashboard");
            
        } catch(error){
            console.log(error);
            alert("Something went wrong")
        }
    }

    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form 
            onSubmit={handleLogin}
            className="bg-white p-8 rounded-2xl shadow-lg w-[350px] flex flex-col gap-5"
            >
                <h1 className="text-3xl font-bold test-center text-gray-800">Login</h1>
                <input type="email" 
                name="email" 
                value={loginForm.email} 
                onChange={handleChange} 
                placeholder="Enter email"
                className="border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"/>
                <input type="password" 
                name="password" 
                value={loginForm.password}
                onChange={handleChange} 
                placeholder="Enter password"
                className="border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"/>
                <button type="submit" className="bg-black text-white p-2 rounded">Login</button>
            </form>
        </div>
    );
}
export default Login;