import "../assets/CSS/Login.css";
import {useState} from "react";
import DMS from "../api/DMS"
import { useNavigate } from "react-router-dom";
import { changeRole} from "../store/roleSlice";
import { useDispatch } from "react-redux";

const Login=()=>{
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    async function sendLogInfo(e){
       e.preventDefault();
       try{
           const logInfo=await fetch("http://localhost:5000/auth/login",{
                method:"POST",
                headers:{
                     "Content-Type":"application/json"
                },
                body:JSON.stringify({
                     Email:email,
                     Password:password
                })
              });
                console.log(logInfo);
                
                const data=await logInfo.json();
                console.log(data);
                if(logInfo.status===200){
                    localStorage.setItem("user",JSON.stringify(data.user));
                    localStorage.setItem("token",data.token);
                    const role = {
                        role:data.user.UserType,
                        loggedIn:true,
                        isAdmin : data.user.UserType.includes("admin")
                    }
                    console.log(role);
                    
                    dispatch(changeRole(role));
                    navigate("/");

                }
                
       }catch(error){
        console.log(error);
       }
    }

    return (
        <div className="login-page">
            <div className="login">
                <div className="loginTitle">Login</div>
                
                <form onSubmit={sendLogInfo}>
                    <div className="form-group">
                        <label htmlFor="loginEmail" className="form-label">
                            📧 Email Address
                        </label>
                        <input 
                            id="loginEmail" 
                            type="email" 
                            className="form-input"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="loginPass" className="form-label">
                            🔒 Password
                        </label>
                        <input 
                            id="loginPass" 
                            type="password" 
                            className="form-input"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    
                    <div className="loginButton">
                        <button 
                            type="submit" 
                            className="login-btn"
                        >
                            Sign In
                        </button>
                    </div>
                </form>
                
                <div className="login-footer">
                    <p>
                        Don't have an account? <a href="/register">Create one here</a>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login;