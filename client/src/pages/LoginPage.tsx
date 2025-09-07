import React, { useState } from 'react';

export function LoginPage() {
  const [passwordVisible, setPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  return (
    <div className="relative flex size-full min-h-screen flex-col items-center justify-center p-4 overflow-hidden">
      <div className="void-background"></div>
      <div className="auth-core"></div>
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-md backdrop-blur-sm bg-black/20 p-8 rounded-2xl border border-white/10">
        <h2 className="text-4xl font-bold tracking-widest text-center text-white drop-shadow-[0_0_10px_var(--primary-color)] pb-4">
          Login to Sonic AI
        </h2>
        <p className="ephemeral-text text-center text-[var(--placeholder-color)] text-base font-light mb-8">Awaken the nexus. Your presence is required.</p>
        <div className="w-full space-y-8">
          <div className="relative">
            <input className="form-input w-full p-4 text-lg bg-transparent focus:ring-0" placeholder="Email" type="email"/>
            <div className="input-glow"></div>
          </div>
          <div className="relative flex items-center">
            <input className="form-input w-full p-4 text-lg bg-transparent focus:ring-0 pr-12" id="password-input" placeholder="Password" type={passwordVisible ? 'text' : 'password'}/>
            <span className="material-symbols-outlined absolute right-4 password-toggle" onClick={togglePasswordVisibility}>
              {passwordVisible ? 'visibility' : 'visibility_off'}
            </span>
            <div className="input-glow"></div>
          </div>
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <input className="remember-toggle" id="remember-me" type="checkbox"/>
              <label className="text-[var(--placeholder-color)] cursor-pointer hover:text-[var(--primary-color)] transition-colors" htmlFor="remember-me">Remember Me</label>
            </div>
            <a className="text-sm text-[var(--placeholder-color)] hover:text-[var(--primary-color)] transition-colors" href="#">Forgot Password?</a>
          </div>
          <button onClick={() => alert('Login attempt!')} className="aether-orb w-full rounded-full h-14 text-lg font-bold tracking-wider">
            LOG IN
          </button>
        </div>
        <p className="text-[var(--placeholder-color)] text-sm font-normal leading-normal py-6 text-center">Or connect with</p>
        <div className="flex w-full justify-center gap-4">
          <button onClick={() => alert('Logging in with Google!')} className="oauth-orb google-orb flex-1 rounded-full h-12 text-sm font-bold tracking-wider flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25C22.56 11.45 22.49 10.68 22.35 9.93H12.25V14.4H18.17C17.92 15.75 17.22 16.92 16.18 17.65V20.25H20.08C21.76 18.69 22.56 16.16 22.56 12.25Z"></path>
              <path d="M12.25 23C15.42 23 18.12 21.96 20.08 20.25L16.18 17.65C15.11 18.4 13.79 18.88 12.25 18.88C9.59001 18.88 7.31001 17.08 6.44001 14.63H2.43001V17.26C4.38001 20.68 8.04001 23 12.25 23Z"></path>
              <path d="M6.44 14.63C6.18 13.88 6.02 13.08 6.02 12.25C6.02 11.42 6.18 10.62 6.44 9.87V7.24H2.43C1.52 8.98 1 10.56 1 12.25C1 13.94 1.52 15.52 2.43 17.26L6.44 14.63Z"></path>
              <path d="M12.25 5.62C13.92 5.62 15.22 6.22 15.78 6.75L18.66 4C16.89 2.31 14.6 1.5 12.25 1.5C8.04001 1.5 4.38001 3.81 2.43001 7.24L6.44001 9.87C7.31001 7.42 9.59001 5.62 12.25 5.62Z"></path>
            </svg>
            Google
          </button>
          <button onClick={() => alert('Logging in with CloudSync!')} className="oauth-orb flex-1 rounded-full h-12 text-sm font-bold tracking-wider">
            CloudSync
          </button>
        </div>
      </div>
    </div>
  );
}
