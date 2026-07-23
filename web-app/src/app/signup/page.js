'use client';
import { signup } from '../actions'; 
import { useState } from 'react';
import Link from 'next/link';

export default function SignupPage() {
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSignup(formData) {
    const result = await signup(formData);
    
    if (result?.error) {
      setError(result.error);
      setIsSuccess(false);
    } else if (result?.success) {
      setIsSuccess(true);
      setError('');
    }
  }

  return (
    <div className="flex h-screen items-center justify-center bg-black text-white">
      {isSuccess ? (
        // Agar Signup successful hai toh ye dikhayein
        <div className="p-8 border border-green-500 rounded-lg w-96 text-center">
          <h2 className="text-2xl text-green-500 mb-4">Success!</h2>
          <p className="mb-6">Sign Up Successfully Completed.</p>
          <Link href="/login" className="text-blue-400 underline">
            Go to Login Page
          </Link>
        </div>
      ) : (
        // Agar Signup abhi nahi hua toh form dikhayein
        <form action={handleSignup} className="p-8 border border-gray-800 rounded-lg w-96 flex flex-col gap-4">
          <h2 className="text-xl uppercase tracking-widest text-center">Sign Up</h2>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          
          <input name="name" type="text" placeholder="Full Name" required className="bg-transparent border-b border-gray-700 p-2 outline-none" />
          <input name="email" type="email" placeholder="Email" required className="bg-transparent border-b border-gray-700 p-2 outline-none" />
          <input name="password" type="password" placeholder="Password" required className="bg-transparent border-b border-gray-700 p-2 outline-none" />
          
          <button type="submit" className="border border-white py-2 hover:bg-white hover:text-black transition-all font-bold">
            CREATE ACCOUNT
          </button>
        </form>
      )}
    </div>
  );
}