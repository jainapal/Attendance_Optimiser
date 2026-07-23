import { Sparkles } from "lucide-react";

export default function LoginPage({
  authEmail,
  setAuthEmail,
  authName,
  setAuthName,
  authPassword,
  setAuthPassword,
  isRegistering,
  setIsRegistering,
  handleAuthSubmit,
}) {
  return (
    <div className="max-w-md lg:max-w-lg mx-auto min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center px-6 font-sans">
        <div className="space-y-6 text-center">
          <div className="inline-flex p-4 bg-violet-600 rounded-3xl shadow-xl shadow-violet-600/30 mb-2 animate-bounce">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white">Attendance Matrix</h1>
            <p className="text-sm text-slate-400 mt-1">Sign in to sync your semester timetable live.</p>
          </div>
        </div>

        <div className="bg-slate-900 rounded-3xl lg:p-10 mt-4">
        <form onSubmit={handleAuthSubmit} className="mt-8 space-y-4">
          {isRegistering && (
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-violet-400">Full Name</label>
              <input 
                type="text" placeholder="e.g. Alex Mercer" value={authName} onChange={e => setAuthName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm mt-1.5 focus:border-violet-500 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-violet-400">College Email</label>
            <input 
              type="email" placeholder="student@university.edu" value={authEmail} onChange={e => setAuthEmail(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm mt-1.5 focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-violet-400">Security Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={authPassword} 
              onChange={e => setAuthPassword(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm mt-1.5 focus:border-violet-500 focus:outline-none text-white"
            />
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 py-3.5 rounded-xl font-bold text-sm tracking-wide text-white shadow-lg shadow-violet-600/20 active:scale-[0.99] transition-all">
            {isRegistering ? "Create Tracker Account" : "Access Live Matrix"}
          </button>
        </form>
        </div>
        
        <p className="text-center text-xs text-slate-500 mt-6 font-medium">
          {isRegistering ? "Already tracing logs?" : "First time using the calculator?"}{' '}
          <button onClick={() => setIsRegistering(!isRegistering)} className="text-violet-400 hover:underline font-bold">
            {isRegistering ? "Sign In Here" : "Register Classes Now"}
          </button>
        </p>
      </div>
  );
}
