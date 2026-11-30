
import { useNavigate } from "react-router-dom";

const IntroPage = () => {
  const navigate = useNavigate();

  const goToProfile = () => {
    navigate("/profilepage");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-100 text-slate-800">

      {/* Background Glow 1 */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl sm:h-96 sm:w-96" />

      {/* Background Glow 2 */}
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl sm:h-[28rem] sm:w-[28rem]" />

      {/* Background Glow 3 */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/5 blur-3xl sm:h-96 sm:w-96" />

      {/* Subtle Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(79,70,229,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(79,70,229,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Floating Decorative Circles */}
      {/* <div className="pointer-events-none absolute left-[12%] top-[20%] h-3 w-3 animate-pulse rounded-full bg-indigo-300/60 shadow-lg shadow-indigo-300/40" /> */}

      {/* <div className="pointer-events-none absolute right-[15%] top-[28%] h-2 w-2 animate-pulse rounded-full bg-violet-300/60 shadow-lg shadow-violet-300/40" /> */}

      {/* <div className="pointer-events-none absolute bottom-[25%] left-[18%] h-2 w-2 animate-pulse rounded-full bg-indigo-300/50" /> */}

      {/* <div className="pointer-events-none absolute bottom-[20%] right-[20%] h-3 w-3 animate-pulse rounded-full bg-violet-300/50" /> */}

      {/* Main Content */}
      <main className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-8">

        <div className="flex w-full max-w-3xl flex-col items-center justify-center text-center">

          {/* Logo Glow */}
          <div className="relative">

            <div className="absolute inset-0 scale-125 rounded-[2rem] bg-indigo-500/20 blur-2xl" />

            {/* Logo */}
            <button
              type="button"
              onClick={goToProfile}
              aria-label="Go to profile page"
              className="group relative flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/60 bg-white/70 shadow-2xl shadow-indigo-200/60 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:scale-105 hover:border-indigo-200 hover:bg-white/90 hover:shadow-indigo-300/50 sm:h-28 sm:w-28 lg:h-32 lg:w-32"
            >
              <div className="absolute inset-[5px] rounded-[1.7rem] bg-gradient-to-br from-indigo-500 to-violet-600 opacity-90" />

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                className="relative z-10 h-12 w-12 text-white transition duration-500 group-hover:scale-110 sm:h-14 sm:w-14 lg:h-16 lg:w-16"
              >
                <path
                  d="M4 17V7l5 6 3-4 3 4 5-6v10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* Brand */}
          <button
            type="button"
            onClick={goToProfile}
            aria-label="Go to profile page"
            className="group cursor-pointer mt-7 sm:mt-9"
          >
            <h1 className="text-5xl font-black tracking-[-0.04em] text-slate-800 drop-shadow-sm sm:text-6xl md:text-7xl lg:text-8xl">

              <span className="transition duration-300 group-hover:text-indigo-700">
                finansi
              </span>

              {/* Bouncing O */}
              <span className="bounce-o inline-block bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 bg-clip-text text-transparent">
                o
              </span>

              <span className="text-indigo-600">
                .
              </span>

            </h1>
          </button>

          {/* Tagline */}
          <p className="mt-4 max-w-md px-4 text-sm leading-6 text-slate-500 sm:mt-5 sm:text-base lg:text-lg">
            Your personal finance space
          </p>

          {/* Divider */}
          <div className="mt-7 flex items-center gap-3 sm:mt-8">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-indigo-300 sm:w-16" />

            <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 shadow-lg shadow-indigo-300" />

            <div className="h-px w-10 bg-gradient-to-l from-transparent to-violet-300 sm:w-16" />
          </div>

          {/* Button */}
          <button
            type="button"
            onClick={goToProfile}
            className="mt-8 inline-flex items-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-300 sm:mt-10 sm:px-9 sm:py-4 sm:text-base"
          >
            <span>Get Started</span>

            <span className="ml-3 text-lg">
              →
            </span>
          </button>

          {/* Bottom Text */}
          <p className="mt-8 text-[10px] font-semibold tracking-[0.3em] text-slate-400 sm:mt-10 sm:text-xs">
            MANAGE • PLAN • GROW
          </p>

        </div>
      </main>

      {/* Animation */}
      <style>{`
        @keyframes bounce-o {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-12px);
          }
        }

        .bounce-o {
          animation: bounce-o 1.1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default IntroPage;
