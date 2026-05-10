import React from 'react'
import * as Yup from "yup";
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAuth } from '../../Context/useAuth';
import { Link } from 'react-router-dom';

type Props = {}

type RegisterFormsInputs = {
    email: string
    userName: string;
    password: string
};

const validation = Yup.object().shape({
 email: Yup.string().email("Must be a valid email").required("Email is required"),
 userName: Yup.string().required("Username is required"),
 password: Yup.string().required("Password is required")
});

const RegisterPage = (props: Props) => {
    const {registerUser} = useAuth();
    const {register, handleSubmit, formState: {errors}} = useForm<RegisterFormsInputs>({resolver: yupResolver(validation)})

    const handleRegister = (form: RegisterFormsInputs ) => {
        registerUser(form.email, form.userName, form.password);
    }

  return (
    <section className="bg-gray-50 dark:bg-gray-950">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <Link to="/" className="flex items-center mb-6">
          <span className="text-3xl font-extrabold tracking-tight text-darkBlue dark:text-blue-400">
            Bourse<span className="text-lightGreen">.</span>
          </span>
        </Link>
        <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow sm:max-w-md xl:p-0">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white md:text-2xl">
              Create your account
            </h1>
            <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit(handleRegister)}>
              <div>
                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-200">Email</label>
                <input
                  type="email" id="email" placeholder="you@example.com"
                  className="bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                  {...register("email")}
                />
                {errors.email && <p className='text-red-500 text-sm mt-1'>{errors.email.message}</p>}
              </div>
              <div>
                <label htmlFor="username" className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-200">Username</label>
                <input
                  type="text" id="username" placeholder="Username"
                  className="bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                  {...register("userName")}
                />
                {errors.userName && <p className='text-red-500 text-sm mt-1'>{errors.userName.message}</p>}
              </div>
              <div>
                <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-200">Password</label>
                <input
                  type="password" id="password" placeholder="••••••••"
                  className="bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                  {...register("password")}
                />
                {errors.password && <p className='text-red-500 text-sm mt-1'>{errors.password.message}</p>}
              </div>
              <button type="submit" className="w-full text-white bg-lightGreen hover:opacity-80 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-opacity">
                Sign up
              </button>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Already have an account?{" "}
                <Link to="/login" className="font-medium text-lightGreen hover:underline">Sign in</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RegisterPage
