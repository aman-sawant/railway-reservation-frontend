import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup(){
    const navigate=useNavigate();
    const [form,setForm]=useState({
        name: "",
        email: "",
        password: ""
    });
    const handleChange=(e)=>{
        setForm({
            ...form,[e.target.name]:e.target.value
        });
    };
    const handleSubmit=async (e)=>{
        e.preventDefault();
        try{
            const response=await fetch("http://localhost:8080/auth/signup",
                {
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body: JSON.stringify(form)
                }
            );
            if(!response.ok){
                alert("Invalid Credentials");
                return;
            }
            alert("Signup Successful");
            navigate("/login");
        } catch(error) {
            console.log(error);
            alert("Something went wrong");
        }
    };

    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form 
            onSubmit={handleSubmit} 
            className="bg-white p-8 rounded-2xl shodow-lg w-[350px] flex flex-col gap-5">
                <h1 className="text-3xl font-bold text-center text-gray-800">
                    Signup
                </h1>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={form.name}
                    onChange={handleChange}
                    className="border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={form.email}
                    onChange={handleChange}
                    className="border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={form.password}
                    onChange={handleChange}
                    className="border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-300"
                >
                    Signup
                </button>
                <p className="text-center text-gray-600">
                    Already have an account?
                    <span
                        className="text-blue-600 cursor-pointer ml-1"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </span>
                </p>
            </form>
        </div>
    );
}

export default Signup;