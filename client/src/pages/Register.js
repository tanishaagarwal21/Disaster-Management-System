import "../assets/CSS/Register.css";
import { useState } from "react";
import DMS from "../api/DMS";
import { useNavigate } from "react-router-dom";

const Register=()=>{
    const navigate = useNavigate();
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [phnNumber,setPhnNumber]=useState("");
    const [thana,setThana]=useState("");
    const [district,setDistrict]=useState("");
    const [pass, setPass]=useState("");
    const [address,setAddress]=useState("");

    async function sendRegInfo(){
        try{
            const regInfo={
                Name:name,
                Email:email,
                Phone:phnNumber,
                Address:address + ", " + thana + ", " + district,
                Password:pass,
                UserType: ["affected"],
                Available : true,
                Community : [],
                CreationTime : new Date().toISOString()
            }
            console.log(regInfo);
            const response = await fetch("http://localhost:5000/auth/register",{    
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(regInfo)
            });
            console.log(response);
            const data = await response.json();
            console.log(data);
            if(response.status === 201){
                window.location.href = "/auth/login";                
            }
            else if(response.status === 500){
                alert(data.error);
            }


        }catch(err){
            console.log(err);
        }
    }

    return (
        <div className="RegContainer">
            <div className="RegForm">
                <div className="register-title">Create Your Account</div>
                <form onSubmit={(e) => { e.preventDefault(); sendRegInfo(); }}>
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="name">👤 Full Name</label>
                            <input 
                                id="name"
                                type="text" 
                                className="form-input"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e)=>{setName(e.target.value);}}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">📧 Email Address</label>
                            <input 
                                id="email"
                                type="email" 
                                className="form-input"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e)=>{setEmail(e.target.value);}}
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="phone">📞 Phone Number</label>
                            <input 
                                id="phone"
                                type="tel" 
                                className="form-input"
                                placeholder="Enter your phone number"
                                value={phnNumber}
                                onChange={(e)=>{setPhnNumber(e.target.value);}}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="thana">🏢 Thana/Upazila</label>
                            <input 
                                id="thana"
                                type="text" 
                                className="form-input"
                                placeholder="Enter your thana"
                                value={thana}
                                onChange={(e)=>{setThana(e.target.value);}}
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="district">🏝️ District</label>
                            <input 
                                id="district"
                                type="text" 
                                className="form-input"
                                placeholder="Enter your district"
                                value={district}
                                onChange={(e)=>{setDistrict(e.target.value);}}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">🔒 Password</label>
                            <input 
                                id="password"
                                type="password" 
                                className="form-input"
                                placeholder="Create a strong password"
                                value={pass}
                                onChange={(e)=>{setPass(e.target.value);}}
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="address">🏠 Full Address</label>
                        <input 
                            id="address"
                            type="text" 
                            className="form-input"
                            placeholder="Enter your detailed address"
                            value={address}
                            onChange={(e)=>{setAddress(e.target.value);}}
                            required
                        />
                    </div>
                    
                    <div className="form-actions">
                        <button type="submit" className="register-btn">
                            Create Account
                        </button>
                    </div>
                </form>
                
                <div className="register-footer">
                    <p>
                        Already have an account? <a href="/auth/login">Sign in here</a>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Register;