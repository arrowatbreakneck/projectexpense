import { useState } from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { FaChartPie, FaArrowRight, FaUserPlus, FaSignInAlt } from "react-icons/fa";

const Home = () => {
  const [formType, setFormType] = useState<"signup" | "login" | null>(null);
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const navigate = useNavigate();

  const showNotification = (
    message: string,
    type: "success" | "error"
  ) => {
    setNotification({ message, type });
    window.setTimeout(() => setNotification(null), 3500);
  };

  const signupFormik = useFormik({
    initialValues: {
      fullname: "",
      email: "",
      password: "",
    },
    onSubmit: async (values) => {
      try {
        // Check whether the email is already registered before signing up.
        const emailCheckResponse = await fetch(
          "https://backend-projectexpense.onrender.com/api/auth/checkemail",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ email: values.email.trim() }),
          }
        );

        const emailCheckText = await emailCheckResponse.text();
        let emailCheckData: any = emailCheckText;

        try {
          emailCheckData = JSON.parse(emailCheckText);
        } catch {
          // The API may return plain text instead of JSON.
        }

        const emailStatus =
          typeof emailCheckData === "string"
            ? emailCheckData
            : emailCheckData?.message ??
              emailCheckData?.status ??
              emailCheckData?.response ??
              "";

        if (!emailCheckResponse.ok) {
          showNotification("Unable to verify email. Please try again.", "error");
          return;
        }

        if (String(emailStatus).trim().toLowerCase() === "exist") {
          showNotification(
            "Email already exists. Please use another email.",
            "error"
          );
          return;
        }

        if (
          String(emailStatus).trim().toLowerCase() !== "no its new email"
        ) {
          showNotification("Unable to verify email. Please try again.", "error");
          return;
        }

        // Register only after the email check confirms it is new.
        const signinActivate = await fetch(
          "https://backend-projectexpense.onrender.com/api/auth/Signup",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(values),
          }
        );

        const serverResponse = await signinActivate.json();
        console.log("data:", serverResponse);

        if (!signinActivate.ok) {
          showNotification(
            serverResponse.message || "Signup failed. Please try again.",
            "error"
          );
          return;
        }

        showNotification(
          "User name and password added successfully",
          "success"
        );
        setFormType("login");
      } catch (error) {
        console.error("Signup error:", error);
        showNotification("Unable to sign up. Please try again.", "error");
      }
    },
  });

  // Login formik
  const loginFormik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: async (values) => {
      try {
        const loginActivate = await fetch(
          "https://backend-projectexpense.onrender.com/api/auth/login",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(values),
          }
        );

        const serverloginResponse = await loginActivate.json();
        console.log("data:", serverloginResponse);

        if (loginActivate.ok && serverloginResponse.token) {
          localStorage.setItem("token", serverloginResponse.token);
          showNotification("Login successful!", "success");
          window.setTimeout(() => navigate("/profilePage"), 900);
        } else {
          showNotification(
            "Check the username and password and try again",
            "error"
          );
        }
      } catch (error) {
        console.error("Login error:", error);
        showNotification(
          "Check the username and password and try again",
          "error"
        );
      }
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-100 text-slate-800">
      {notification && (
        <div
          role="alert"
          aria-live="polite"
          className={`fixed left-1/2 top-20 z-[100] flex w-[calc(100%-2rem)] max-w-xs -translate-x-1/2 items-center gap-3 rounded-xl border px-4 py-3 shadow-2xl sm:top-24 sm:w-[calc(100%-3rem)] sm:max-w-md sm:px-5 sm:py-4 md:max-w-lg lg:top-28 ${
            notification.type === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          <span className="text-xl" aria-hidden="true">
            {notification.type === "success" ? "✓" : "⚠"}
          </span>
          <p className="text-sm font-semibold">{notification.message}</p>
          <button
            type="button"
            onClick={() => setNotification(null)}
            aria-label="Close notification"
            className="ml-2 font-bold opacity-60 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      )}

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">
        <div className="mx-auto flex min-h-[72px] w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* LOGO */}
          <a
            href="/"
            className="flex items-center gap-3 transition duration-200 hover:opacity-90"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-400 to-violet-600 shadow-lg shadow-indigo-500/20">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                className="h-6 w-6 text-white"
              >
                <path
                  d="M4 17V7l5 6 3-4 3 4 5-6v10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <span className="text-xl font-extrabold tracking-tight sm:text-2xl">
              finansio<span className="text-indigo-400">.</span>
            </span>
          </a>

          {/* LOGIN / SIGNUP - LEFT SIDE OF NAVBAR */}
          <nav className="flex items-center gap-2 sm:gap-3">

            <button
              type="button"
              onClick={() => setFormType("signup")}
              className={`inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition duration-200 sm:px-5 ${
                formType === "signup"
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-900/30"
                  : "border border-slate-600 bg-white/5 text-slate-200 hover:border-indigo-400 hover:bg-indigo-500/10 hover:text-white"
              }`}
            >
              <FaUserPlus className="text-sm" />
              <span>Sign In</span>
            </button>

            <button
              type="button"
              onClick={() => setFormType("login")}
              className={`inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition duration-200 sm:px-5 ${
                formType === "login"
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-900/30"
                  : "border border-slate-600 bg-white/5 text-slate-200 hover:border-indigo-400 hover:bg-indigo-500/10 hover:text-white"
              }`}
            >
              <FaSignInAlt className="text-sm" />
              <span>Log In</span>
            </button>

          </nav>
        </div>
      </header>

      {/* MAIN */}
      <main className="relative flex min-h-[calc(100vh-72px)] w-full items-center justify-center overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:px-8">

        {/* Decorative background circles */}
        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-violet-300/30 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-40 w-40 -translate-x-1/2 rounded-full bg-indigo-200/20 blur-3xl" />

        {/* HOME / HERO */}
        {!formType && (
          <section className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">

            {/* LEFT CONTENT */}
            <div className="text-center lg:text-left">

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-xs font-bold tracking-wide text-indigo-600 shadow-sm sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                YOUR SMART FINANCE SPACE
              </div>

              <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Take control of
                <span className="block bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  your finances.
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base lg:mx-0 lg:text-lg">
                Track your expenses, manage your money and build better
                financial habits with a simple and organized experience.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">

                <button
                  type="button"
                  onClick={() => setFormType("signup")}
                  className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition duration-200 hover:-translate-y-1 hover:shadow-xl sm:px-8"
                >
                  Get Started
                  <FaArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => setFormType("login")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-bold text-slate-700 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 sm:px-8"
                >
                  <FaSignInAlt />
                  Log In
                </button>

              </div>

              {/* Small feature cards */}
              <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">

                <div className="rounded-2xl border border-white bg-white/70 p-4 text-center shadow-sm backdrop-blur-sm">
                  <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                    <FaChartPie />
                  </div>
                  <p className="text-xs font-bold text-slate-700">
                    Track
                  </p>
                </div>

                <div className="rounded-2xl border border-white bg-white/70 p-4 text-center shadow-sm backdrop-blur-sm">
                  <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                    <span className="text-sm font-black">₹</span>
                  </div>
                  <p className="text-xs font-bold text-slate-700">
                    Manage
                  </p>
                </div>

                <div className="rounded-2xl border border-white bg-white/70 p-4 text-center shadow-sm backdrop-blur-sm">
                  <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                    <span className="text-sm font-black">↗</span>
                  </div>
                  <p className="text-xs font-bold text-slate-700">
                    Grow
                  </p>
                </div>

              </div>
            </div>

            {/* RIGHT VISUAL CARD */}
            <div className="relative hidden lg:block">

              <div className="absolute -right-5 -top-5 h-20 w-20 rounded-2xl bg-indigo-200/40" />
              <div className="absolute -bottom-6 -left-5 h-24 w-24 rounded-full bg-violet-200/50" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/80 p-7 shadow-2xl shadow-indigo-200/60 backdrop-blur-xl">

                <div className="mb-7 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                      Financial Overview
                    </p>
                    <h2 className="mt-1 text-2xl font-black text-slate-800">
                      Your money, simplified.
                    </h2>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg">
                    <FaChartPie className="text-lg" />
                  </div>
                </div>

                {/* Fake chart */}
                <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-50 p-5">

                  <div className="flex h-40 items-end justify-between gap-3">
                    <div className="w-full rounded-t-lg bg-indigo-200" style={{ height: "38%" }} />
                    <div className="w-full rounded-t-lg bg-indigo-300" style={{ height: "58%" }} />
                    <div className="w-full rounded-t-lg bg-indigo-400" style={{ height: "45%" }} />
                    <div className="w-full rounded-t-lg bg-indigo-500" style={{ height: "75%" }} />
                    <div className="w-full rounded-t-lg bg-violet-500" style={{ height: "90%" }} />
                  </div>

                  <div className="mt-4 flex justify-between text-[10px] font-semibold text-slate-400">
                    <span>JAN</span>
                    <span>FEB</span>
                    <span>MAR</span>
                    <span>APR</span>
                    <span>MAY</span>
                  </div>

                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">

                  <div className="rounded-2xl bg-indigo-50 p-4">
                    <p className="text-xs text-slate-500">
                      Smart tracking
                    </p>
                    <p className="mt-1 text-sm font-bold text-indigo-700">
                      Expenses
                    </p>
                  </div>

                  <div className="rounded-2xl bg-violet-50 p-4">
                    <p className="text-xs text-slate-500">
                      Better planning
                    </p>
                    <p className="mt-1 text-sm font-bold text-violet-700">
                      Goals
                    </p>
                  </div>

                </div>
              </div>
            </div>
          </section>
        )}

        {/* SIGNUP FORM */}
        {formType === "signup" && (
          <section className="relative z-10 w-full max-w-5xl">

            <div className="grid overflow-hidden rounded-[2rem] border border-white/80 bg-white/90 shadow-2xl shadow-indigo-200/60 backdrop-blur-xl lg:grid-cols-2">

              {/* FORM SIDE */}
              <div className="order-2 p-6 sm:p-9 lg:order-1 lg:p-12">

                <div className="mb-7">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                    <FaUserPlus className="text-lg" />
                  </div>

                  <p className="text-xs font-bold uppercase tracking-widest text-indigo-500">
                    Start your journey
                  </p>

                  <h2 className="mt-2 text-3xl font-black text-slate-800 sm:text-4xl">
                    Create account
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Build your personal finance space and start managing your
                    money smarter.
                  </p>
                </div>

                <form
                  onSubmit={signupFormik.handleSubmit}
                  className="space-y-5"
                >

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="fullname"
                      placeholder="Enter your full name"
                      value={signupFormik.values.fullname}
                      onChange={signupFormik.handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Email
                    </label>

                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={signupFormik.values.email}
                      onChange={signupFormik.handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Password
                    </label>

                    <input
                      type="password"
                      name="password"
                      placeholder="Create a password"
                      value={signupFormik.values.password}
                      onChange={signupFormik.handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    Create My Account
                    <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                  </button>

                </form>

                <p className="mt-6 text-center text-sm text-slate-500">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setFormType("login")}
                    className="font-bold text-indigo-600 hover:text-violet-600"
                  >
                    Log in
                  </button>
                </p>
              </div>

              {/* DECORATIVE SIDE */}
              <div className="relative order-1 hidden overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 lg:order-2 lg:block">

                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
                <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-violet-300/20" />

                <div className="relative flex h-full min-h-[560px] flex-col justify-between p-12 text-white">

                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                      <FaChartPie className="text-2xl" />
                    </div>

                    <h3 className="mt-8 text-4xl font-black leading-tight">
                      Your financial
                      <span className="block text-indigo-100">
                        journey starts here.
                      </span>
                    </h3>

                    <p className="mt-5 max-w-sm text-sm leading-7 text-indigo-100">
                      Organize your expenses, understand your spending and
                      make better financial decisions.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
                    <p className="text-sm font-semibold">
                      ✦ Simple. Smart. Organized.
                    </p>
                    <p className="mt-1 text-xs text-indigo-100">
                      Everything you need for a clearer financial life.
                    </p>
                  </div>

                </div>
              </div>

            </div>
          </section>
        )}

        {/* LOGIN FORM */}
        {formType === "login" && (
          <section className="relative z-10 w-full max-w-5xl">

            <div className="grid overflow-hidden rounded-[2rem] border border-white/80 bg-white/90 shadow-2xl shadow-indigo-200/60 backdrop-blur-xl lg:grid-cols-2">

              {/* DECORATIVE SIDE */}
              <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#111827] via-indigo-950 to-violet-900 lg:block">

                <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/20" />
                <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-violet-500/20" />

                <div className="relative flex h-full min-h-[520px] flex-col justify-between p-12 text-white">

                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-400 to-violet-600">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.3"
                          className="h-6 w-6"
                        >
                          <path
                            d="M4 17V7l5 6 3-4 3 4 5-6v10"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>

                      <span className="text-2xl font-extrabold">
                        finansio<span className="text-indigo-400">.</span>
                      </span>
                    </div>

                    <h3 className="mt-10 text-4xl font-black leading-tight">
                      Welcome
                      <span className="block text-indigo-300">
                        back.
                      </span>
                    </h3>

                    <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
                      Continue your financial journey and keep your money
                      organized in one place.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                      <p className="text-2xl font-black text-indigo-300">
                        ₹
                      </p>
                      <p className="mt-1 text-xs text-slate-300">
                        Manage smarter
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                      <p className="text-2xl font-black text-violet-300">
                        ↗
                      </p>
                      <p className="mt-1 text-xs text-slate-300">
                        Plan better
                      </p>
                    </div>

                  </div>

                </div>
              </div>

              {/* LOGIN FORM SIDE */}
              <div className="p-6 sm:p-9 lg:p-12">

                <div className="mb-8">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                    <FaSignInAlt className="text-lg" />
                  </div>

                  <p className="text-xs font-bold uppercase tracking-widest text-violet-500">
                    Your finance space
                  </p>

                  <h2 className="mt-2 text-3xl font-black text-slate-800 sm:text-4xl">
                    Log in
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Welcome back. Enter your details to continue.
                  </p>
                </div>

                <form
                  onSubmit={loginFormik.handleSubmit}
                  className="space-y-5"
                >

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Email
                    </label>

                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={loginFormik.values.email}
                      onChange={loginFormik.handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Password
                    </label>

                    <input
                      type="password"
                      name="password"
                      placeholder="Enter your password"
                      value={loginFormik.values.password}
                      onChange={loginFormik.handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    Log In
                    <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                  </button>

                </form>

                <p className="mt-6 text-center text-sm text-slate-500">
                  Don't have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setFormType("signup")}
                    className="font-bold text-indigo-600 hover:text-violet-600"
                  >
                    Sign up
                  </button>
                </p>

              </div>

            </div>
          </section>
        )}

      </main>
    </div>
  );
};

export default Home;