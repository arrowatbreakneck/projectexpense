import Navbar from "./Navbar";
import { useState } from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [formType, setFormType] = useState<"signup" | "login" | null>(null);

 const navigate = useNavigate();
  const signupFormik = useFormik({
    initialValues: {
      fullname: "",
      email: "",
      password: "",
    },
    onSubmit: async(values) => {
      try{
        const signinActivate = await fetch("http://localhost:8000/api/auth/signup",{
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify(values)
        });
        const serverResponse = await signinActivate.json();
        console.log("data:",serverResponse);
      //  if(serverResponse==="User registered successfully"){
        navigate("/CreateExpense")
      //  }else {
      //     alert(serverResponse.message);
      //   }
      }catch(error){
        console.log("error")
      }
      // const signupInfo = {
      //   fullname:values.fullName,
      //   email:values.email,
      //   password:values.password
      // }
//       const stringInfo = localStorage.getItem("signupValue");
//       let parsedInfo = [];
//       if(!stringInfo){
//         parsedInfo = [signupInfo]
//       }else{
//         try{
// parsedInfo = JSON.parse(stringInfo);
// parsedInfo.push(signupInfo);
//         }catch(error) {
//           console.error("Invalid JSON in localStorage");
//           parsedInfo = [signupInfo];
//         }
//       }
//       localStorage.setItem("signupValue",JSON.stringify(parsedInfo))
    
     
    },
  });

  // Login formik
  const loginFormik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: async(values) => {
      try{
        const loginActivate = await fetch("http://localhost:8000/api/auth/login",{
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify(values)
        });
        const serverloginResponse = await loginActivate.json();
        console.log("data:",serverloginResponse);
      //  if(serverloginResponse ==="login"){
      if(serverloginResponse.token){
        localStorage.setItem("token",serverloginResponse.token);
        navigate("/profilePage")}
      //  }else {
      //     alert(serverloginResponse.message);
      //   }
      }catch(error){
        console.log("error")
      }
      
    },
  });

  return (
    <div>
      <Navbar />
      <div className="flex flex-col min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100">
        {/* Navbar */}
        <nav className="hidden md:flex justify-between items-center bg-indigo-600 text-white px-6 py-4 shadow-lg">
          <h1 className="text-2xl font-bold tracking-wide">💰 Expense Tracker</h1>
          <div className="space-x-6">
            <button
              onClick={() => setFormType("signup")}
              className="hover:text-yellow-300 transition"
            >
              Sign Up
            </button>
            <button
              onClick={() => setFormType("login")}
              className="hover:text-yellow-300 transition"
            >
              Login
            </button>
          </div>
        </nav>

        <main className="flex-grow flex flex-col items-center justify-center text-center px-6">
          {!formType && (
            <>
              <h2 className="text-3xl md:text-5xl font-extrabold text-indigo-700 mb-4">
                Welcome to Expense Tracker
              </h2>
              <p className="text-gray-600 mb-8 max-w-lg">
                Take control of your finances with ease. Track, manage, and save smarter.
              </p>
              <div className="space-x-4">
                <button
                  onClick={() => setFormType("signup")}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
                >
                  Sign Up
                </button>
                <button
                  onClick={() => setFormType("login")}
                  className="bg-gray-700 text-white px-6 py-2 rounded-lg shadow hover:bg-gray-800 transition"
                >
                  Login
                </button>
              </div>
            </>
          )}

          {formType === "signup" && (
            <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-md mt-6">
              <h3 className="text-2xl font-bold text-indigo-600 mb-6">Create Account</h3>
              <form onSubmit={signupFormik.handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="fullname"
                  placeholder="Full Name"
                  value={signupFormik.values.fullname}
                  onChange={signupFormik.handleChange}
                  className="w-full border p-3 rounded focus:ring-2 focus:ring-indigo-400"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={signupFormik.values.email}
                  onChange={signupFormik.handleChange}
                  className="w-full border p-3 rounded focus:ring-2 focus:ring-indigo-400"
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={signupFormik.values.password}
                  onChange={signupFormik.handleChange}
                  className="w-full border p-3 rounded focus:ring-2 focus:ring-indigo-400"
                />
                <button
                  type="submit"
                  className="w-full bg-indigo-600 text-white py-3 rounded-lg shadow hover:bg-indigo-700 transition"
                >
                  Sign Up
                </button>
              </form>
            </div>
          )}

         
          {formType === "login" && (
            <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-md mt-6">
              <h3 className="text-2xl font-bold text-gray-700 mb-6">Login</h3>
              <form onSubmit={loginFormik.handleSubmit} className="space-y-4">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={loginFormik.values.email}
                  onChange={loginFormik.handleChange}
                  className="w-full border p-3 rounded focus:ring-2 focus:ring-indigo-400"
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={loginFormik.values.password}
                  onChange={loginFormik.handleChange}
                  className="w-full border p-3 rounded focus:ring-2 focus:ring-indigo-400"
                />
                <button
                  type="submit"
                  className="w-full bg-gray-700 text-white py-3 rounded-lg shadow hover:bg-gray-800 transition"
                >
                  Login
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Home;