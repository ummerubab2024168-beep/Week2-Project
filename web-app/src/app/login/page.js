'use client'; // Client component zaroori hai hooks ke liye

import { login } from '../actions';
import { useState } from 'react';
import Link from 'next/link'; // Signup page par jane ke liye link

export default function LoginPage() {
  const [error, setError] = useState('');

  // Ye function ab database se login check karega
  async function handleLogin(formData) {
    const result = await login(formData);
    
    // Agar login mein error aaya, to message dikhayein
    if (result?.error) {
      setError(result.error);
    }
    // Agar success hua, to 'login' function automatically dashboard par redirect kar dega
  }

  return (
    <div className="flex h-screen items-center justify-center bg-black text-white">
      <form action={handleLogin} className="p-8 border border-gray-800 rounded-lg w-96 flex flex-col gap-4">
        <h2 className="text-xl uppercase tracking-widest text-center">Login</h2>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded text-sm text-center">
            {error}
          </div>
        )}

        {/* Inputs mein 'name' attribute zaroori hai taake formData kaam kare */}
        <input name="email" type="email" placeholder="Email" required className="bg-transparent border-b border-gray-700 p-2 outline-none" />
        <input name="password" type="password" placeholder="Password" required className="bg-transparent border-b border-gray-700 p-2 outline-none" />
        
        <button type="submit" className="border border-white py-2 hover:bg-white hover:text-black transition-all font-bold">
          LOGIN
        </button>

        {/* Signup par jane ke liye link */}
        <div className="text-center text-sm text-gray-500 mt-2">
          Don't have an account? <Link href="/signup" className="text-white underline">Sign Up</Link>
        </div>
      </form>
    </div>
  );
}