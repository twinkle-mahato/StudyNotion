import React from 'react'
import { useState } from 'react';
import {AiOutlineEye, AiOutlineEyeInvisible} from "react-icons/ai";
import { Link } from 'react-router-dom';
import {toast} from "react-hot-toast";
import { useNavigate } from 'react-router-dom';

const SignupForm = ({setIsLoggedIn}) => {

  const navigate = useNavigate();
  const[formData,setFormData] = useState({firstName:"", lastName:"", email:"",password:"", confirmPassword:""});
  const [showPassword,setShowPassword] = useState(false);
  const [showConfirmPassword,setShowConfirmPassword] = useState(false);
  const [accountType, setAccountType]=useState("student");

     function changeHandler(event){
    setFormData((prevData) =>(
      {
      ...prevData,
      [event.target.name] : event.target.value
      }
  ))
  }

  function submitHandler(event){
    event.preventDefault();
    if(formData.password != formData.confirmPassword){
      toast.error("Password do not match");
      return;
    }
  setIsLoggedIn(true);
  toast.success("Account Created");

// This creates a new object accountData by spreading all properties from formData, Example: if formData = {firstName: "John", email: "john@example.com"},then accountData will be {firstName: "John", email: "john@example.com"}.Using ... ensures a copy is made (not just a reference)

  const accountData ={
     ...formData
 };

//  Creates another object finalData which contains,All properties from accountData,Adds a new property accountType,Example: if accountType = "instructor",{firstName: "John", email: "john@example.com", accountType: "instructor"}

 const finalData={
 ...accountData,
 accountType
}
 
 console.log("Printing account data");
 console.log(accountData);


// Redirects the user to /dashboard page after data preparation
  navigate("/dashboard");
}



  return (
    <div>

      {/* student - instructor -table */}
      <div className='flex bg-richblack-800 p-1 gap-x-1 my-6 rounded-full max-w-max'>

        {/* Checks if the accountType state/variable equals "student", if true Background becomes richblack-900, text becomes richblack-5,if false Background is transparent, text becomes richblack-200 */}
        <button className={`${accountType==="student" 
        ?  
       "bg-richblack-900 text-richblack-5" 
       : 
       "bg-transparent text-richblack-200"} 
       py-2 px-5 rounded-full transition-all duration-200`}
    
            onClick={()=>setAccountType("student")}>
          Student
        </button>

        {/* Checks if the accountType state/variable equals "instructor", if true Background becomes richblack-900, text becomes richblack-5,if false Background is transparent, text becomes richblack-200*/}
        <button className={`${accountType==="instructor" 
        ?  "bg-richblack-900 text-richblack-5" 
       : 
       "bg-transparent text-richblack-200"} 
       py-2 px-5 rounded-full transition-all duration-200`}
    
        onClick={()=>setAccountType("instructor")}>
          Instructor
        </button>
        </div>
  
      <form onSubmit={submitHandler}>

{/* First Name and Last Name */}
        <div className='flex gap-x-4 mt-[20px]'>
        <label className='w-full'>
          <p className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]'>
            First Name 
            <sup className='text-pink-200'>*</sup></p>
       <input
          required
          type='text'
          name='firstName'
          onChange={changeHandler}
          value={formData.firstName}
          placeholder='Enter First Name'
          className='bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px]'/>
        </label>

      <label className='w-full'>
          <p className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]'>Last Name <sup className='text-pink-200'>*</sup></p>
       <input
          required
          type='text'
          name='lastName'
          onChange={changeHandler}
          value={formData.lastName}
          placeholder='Enter Last Name'
          className='bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px]'
          />
        </label>
      </div>

      {/* email add */}
      <div className='mt-[20px]'>
      <label className='w-full mt-[20px]'>
          <p className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]'> Email Address<sup className='text-pink-200'>*</sup></p>
       <input
          required
          type='email'
          name='email'
          onChange={changeHandler}
          value={formData.email}
          placeholder='Enter Email Address'
          className='bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px]'
          />
          </label>
          </div>

          {/* create password and confirm Password */}
          <div className='flex w-full gap-x-4 mt-[20px]'>
             <label className='relative w-full '>
          <p className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]'>Create Password<sup className='text-pink-200'>*</sup></p>
       <input
          required
          type={showPassword ? ("text") : ("password")}
          name='password'
          onChange={changeHandler}
          value={formData.password}
          placeholder='Enter Password'
          className='bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px]'
          />

          {/* Takes the previous state value (prev) and flips it,If prev was true → becomes false.If prev was false → becomes true. */}
          <span 
          className='absolute right-3 top-[38px] cursor-pointer'
          onClick={() => setShowPassword((prev) => !prev)}>
              {showPassword ? (<AiOutlineEyeInvisible fontSize={24} fill='#AFB2BF'/>) : (<AiOutlineEye fontSize={24} fill='#AFB2BF'/>) }
            </span>
          </label>

          <label className='relative w-full'>
          <p className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]'>Confirm Password<sup className='text-pink-200'>*</sup></p>
       <input
          required
          type={showConfirmPassword ? ("text") : ("password")}
          name='confirmPassword'
          onChange={changeHandler}
          value={formData.confirmPassword}
          placeholder='Confirm Password'
          className='bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px]'
          />

          {/* if setShowconfirmpassword  prev is true than make it false */}
          <span 
          className='absolute right-3 top-[38px] cursor-pointer'
          onClick={() => setShowConfirmPassword((prev) => !prev)}>
              {showConfirmPassword ? (<AiOutlineEyeInvisible fontSize={24} fill='#AFB2BF'/>) : (<AiOutlineEye fontSize={24} fill='#AFB2BF'/>) }
            </span>
          </label>
     </div>
     <button className='bg-yellow-50 w-full rounded-[8px] font-medium text-richblack-900 px-[12px] py-[8px] mt-6'
     >Create Account</button>

      </form>
      </div>

      
  
  )
}

export default SignupForm