import { AiFillDelete } from "react-icons/ai";
import { MdAccessTimeFilled } from "react-icons/md";
import { BiSolidDislike } from "react-icons/bi";
import { BiSolidLike } from "react-icons/bi";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
function Admin() {
const [reload,setReload] = useState(false)
  function deleteFun (id){
    const data = JSON.parse(localStorage.getItem('login'))
    // console.log(data);
    const newData = data.filter((e)=> e.id != id)
    // console.log(newData);
    localStorage.setItem('login',JSON.stringify(newData))
    setReload( !reload )
  }
  function approveFun (id) {
    updateStatus(id , 'approve')
    
  }
  function rejectFun (id) {
    updateStatus(id , 'reject')
    
  }
  function waitFun (id) {
    updateStatus(id , 'wait')
  }
  
  function updateStatus (id,status){
      const newLogin = loginn.map((e)=>( e.id == id ? {...e , status} : e ))
      localStorage.setItem('login',JSON.stringify(newLogin))
      setReload( !reload )
    }


  const login = {
    email: "salmanhanif@gmail.com",
    password: "12345678",
  };
  const [loginIN, setloginIN] = useState(false);
  useGSAP(() => {
    if (loginIN) {
      gsap.to("#loginId", {
        display: 'none',
        duration: 0.3,
      });
    }
  }, [loginIN]);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();
  function submitForm(data) {
    console.log(data);
    if (data.password == login.password && data.email == login.email) {
      console.log("Correct");
      setloginIN(true);
    } else {
      console.log("Incorrect");
      reset();
    }
  }
  const loginn = JSON.parse(localStorage.getItem('login'))
  console.log(loginn);
  
  return (
    <div className=" flex relative flex-col min-h-screen w-full gap-10 py-5- px-[20px] bg-[#111] text-white justify-center">
      <h2 className="text-7xl font-bold text-center uppercase">Admin Panal</h2>
      <h2 className="text-3xl text-slate-200 font-medium text-center">
        Welcome to Admin panel login details
      </h2>
      {
        loginn.map((e)=>(
          <div key={e.id} className={
            `${e.status == 'approve' ? 'bg-green-600' : ''}
            ${e.status == 'wait' ? 'bg-orange-600' : ''}
            ${e.status == 'reject' ? 'bg-red-600' : ''}
          }w-full border-2 border-white px-[20px] rounded-[5px] flex max-w-[1000px] mx-auto items-center  justify-center min-h-[150px] bg-[#122] `}>
        <div className="h-full flex flex-col justify-between gap-2 w-full">
          <h2 className="font-bold text-4xl">Name : {e.name}</h2>
          <h3 className="font-medium text-2xl text-slate-300">
            Gmail : {e.email}
          </h3>
          <h3 className=" font-light text-[20px] text-gray-400">
            Password : {e.password}
          </h3>
        </div>
        <div className="h-full w-full flex text-5xl cursor-pointer justify-between items-center px-[10px] py-[7px]">
          <BiSolidLike onClick={()=>approveFun(e.id)}/>
          <BiSolidDislike onClick={()=>rejectFun(e.id)}/>
          <MdAccessTimeFilled onClick={()=>waitFun(e.id)}/>
          <AiFillDelete onClick={()=>deleteFun(e.id)}/>
        </div>
      </div>
        ))
      }

      
      <div
        id="loginId"
        className="w-full flex justify-center items-center bg-[#111] h-full absolute top-0 left-0"
      >
        <form
          onSubmit={handleSubmit(submitForm)}
          class="max-w-sm mx-auto border-2 border-white text-white px-5 w-[550px] py-5 rounded-md"
        >
          <h1 className="text-center text-white text-4xl font-bold mb-5">
            Admin Panel
          </h1>
          <div class="mb-5">
            <input
              type="email"
              {...register("email", { required: true })}
              id="email"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Your Email"
              required
            />
          </div>
          <div class="mb-5">
            <input
              placeholder="Password"
              {...register("password", { required: true })}
              type="password"
              id="password"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              required
            />
          </div>
          <div class="flex items-start mb-5">
            <div class="flex items-center h-5">
              <input
                id="remember"
                type="checkbox"
                value=""
                class="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800"
              />
            </div>
            <label
              for="remember"
              class="ms-2 text-sm font-medium text-gray-200 dark:text-gray-300"
            >
              Remember me
            </label>
          </div>
          <button
            type="submit"
            class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Admin;
