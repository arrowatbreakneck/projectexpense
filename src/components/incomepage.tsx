import { useFormik } from "formik";
import { useState } from "react";

import { useNavigate } from "react-router-dom";

const IncomeForm = () => {
  const navigate = useNavigate();

  const [showNotification, setShowNotification] = useState(false);
  const [allreadyexistincome, setallreadyexistincome] = useState(false);

  // Controls whether Add Income or Update Income form is displayed
  const [showUpdateForm, setShowUpdateForm] = useState(false);

  // -----------------------------
  // ADD INCOME FORM
  // -----------------------------
  const formik = useFormik({
    initialValues: {
      income: "",
      duration: "",
    },

    onSubmit: async (values) => {
      try {
        const payload = {
          income: Number(values.income),
          duration: values.duration,
        };

        const sendingValues = await fetch(
          "http://localhost:8000/api/income/addingincome",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(payload),
          }
        );

        const responsefromserver = await sendingValues.json();
        console.log(responsefromserver);

        if (sendingValues.status === 409) {
          formik.resetForm();

          setallreadyexistincome(true);

          setTimeout(() => {
            setallreadyexistincome(false);
          }, 5000);

          return;
        }

        if (sendingValues.ok) {
          formik.resetForm();

          setShowNotification(true);

          setTimeout(() => {
            setShowNotification(false);
          }, 5000);
        }
      } catch (error) {
        console.log("error");
      }
    },
  });

  // -----------------------------
  // UPDATE INCOME FORM
  // -----------------------------
  const updateFormik = useFormik({
    initialValues: {
      income: "",
      duration: "",
    },

    onSubmit: async (values) => {
      try {
        const payload = {
          income: Number(values.income),
          duration: values.duration,
        };

        const updateResponse = await fetch(
          "http://localhost:8000/api/income/updateInc",
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(payload),
          }
        );

        const responseFromServer = await updateResponse.json();

        console.log(responseFromServer);

        if (updateResponse.ok) {
          updateFormik.resetForm();

          setShowNotification(true);

          setTimeout(() => {
            setShowNotification(false);
          }, 5000);

          // Go back to Add Income form after successful update
          setShowUpdateForm(false);
        }
      } catch (error) {
        console.log("Update income error:", error);
      }
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-100 text-slate-800">

      {/* -------------------------------- */}
      {/* SUCCESS NOTIFICATION */}
      {/* -------------------------------- */}

      {showNotification && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6">
          <div className="w-full max-w-sm rounded-2xl border border-green-200 bg-white px-5 py-5 shadow-2xl shadow-green-100 sm:max-w-md sm:px-6 sm:py-6 lg:max-w-lg">

            <div className="flex items-start gap-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-lg font-bold text-green-600 sm:h-11 sm:w-11">
                ✓
              </div>

              <div className="min-w-0">

                <p className="text-sm font-semibold text-slate-800 sm:text-base lg:text-lg">
                  Your input is added successfully.
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">
                  Your income details have been saved.
                </p>

              </div>

            </div>
          </div>
        </div>
      )}

      {/* -------------------------------- */}
      {/* ALREADY EXIST NOTIFICATION */}
      {/* -------------------------------- */}

      {allreadyexistincome && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6">
          <div className="w-full max-w-sm rounded-2xl border border-green-200 bg-white px-5 py-5 shadow-2xl shadow-green-100 sm:max-w-md sm:px-6 sm:py-6 lg:max-w-lg">

            <div className="flex items-start gap-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-lg font-bold text-green-600 sm:h-11 sm:w-11">
                ✓
              </div>

              <div className="min-w-0">

                <p className="text-sm font-semibold text-slate-800 sm:text-base lg:text-lg">
                  you have already added your income,if you want to update ,
                  you can find update button on the top left on the page .
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">
                  Your income details have been saved already.
                </p>

              </div>

            </div>
          </div>
        </div>
      )}

      {/* -------------------------------- */}
      {/* NAVBAR */}
      {/* -------------------------------- */}

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          <a
            href="/profilePage"
            className="flex items-center gap-3"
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

          <a
            href="/profilePage"
            aria-label="Go to home page"
            className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm font-semibold text-slate-200 transition duration-200 hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white sm:px-5"
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5 transition-transform group-hover:-translate-y-0.5"
            >
              <path
                d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span>Home</span>

          </a>

        </div>
      </header>

      {/* -------------------------------- */}
      {/* UPDATE INCOME BUTTON */}
      {/* -------------------------------- */}

      <div className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">

        <button
          type="button"
          onClick={() => {
            setShowUpdateForm(!showUpdateForm);

            // Clear both forms when switching
            formik.resetForm();
            updateFormik.resetForm();
          }}
          className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 sm:px-6 sm:py-3.5 sm:text-base"
        >
          {showUpdateForm ? "Add Income" : "Update Income"}
        </button>

      </div>

      {/* -------------------------------- */}
      {/* MAIN CONTENT */}
      {/* -------------------------------- */}

      <main className="flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-10 sm:px-6 sm:py-14 lg:px-8">

        <section className="w-full max-w-md sm:max-w-lg">

          <div className="rounded-3xl border border-white bg-white/90 p-6 shadow-xl shadow-indigo-100/70 sm:p-8 lg:p-10">

            {/* -------------------------------- */}
            {/* ADD INCOME FORM */}
            {/* -------------------------------- */}

            {!showUpdateForm && (
              <>
                <div className="mb-8 text-center">

                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 shadow-sm">

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.8"
                      stroke="currentColor"
                      className="h-7 w-7"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v12m-3-3.5c0 1.1 1.34 2 3 2s3-.9 3-2-1.34-2-3-2-3-.9-3-2 1.34-2 3-2 3 .9 3 2M6.5 9.5h.01M17.5 14.5h.01"
                      />
                    </svg>

                  </div>

                  <h1 className="text-2xl font-extrabold text-slate-800 sm:text-3xl">
                    Add Your Income
                  </h1>

                  <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
                    Add your income to help us give you a better financial
                    report.
                  </p>

                </div>

                <form
                  onSubmit={formik.handleSubmit}
                  className="space-y-6"
                >

                  {/* Income */}

                  <div>

                    <label
                      htmlFor="income"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Income
                    </label>

                    <input
                      id="income"
                      name="income"
                      min="0"
                      type="number"
                      placeholder="Enter your income"
                      value={formik.values.income}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:text-base"
                    />

                  </div>

                  {/* Duration */}

                  <div>

                    <label
                      htmlFor="duration"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Duration
                    </label>

                    <select
                      id="duration"
                      name="duration"
                      value={formik.values.duration}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:text-base"
                    >

                      <option value="" disabled>
                        Select duration
                      </option>

                      <option value="weekly">
                        Weekly
                      </option>

                      <option value="monthly">
                        Monthly
                      </option>

                      <option value="annually">
                        Annually
                      </option>

                    </select>

                  </div>

                  {/* Submit */}

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 sm:py-4 sm:text-base"
                  >
                    Submit Income
                  </button>

                </form>
              </>
            )}

            {/* -------------------------------- */}
            {/* UPDATE INCOME FORM */}
            {/* -------------------------------- */}

            {showUpdateForm && (
              <>
                <div className="mb-8 text-center">

                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 shadow-sm">

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.8"
                      stroke="currentColor"
                      className="h-7 w-7"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.862 3.487a2.25 2.25 0 0 1 3.182 3.182L8.25 18.464 4 19.5l1.036-4.25L16.862 3.487z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 5l3 3"
                      />
                    </svg>

                  </div>

                  <h1 className="text-2xl font-extrabold text-slate-800 sm:text-3xl">
                    Update Your Income
                  </h1>

                  <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
                    Update your income details to keep your financial report
                    accurate.
                  </p>

                </div>

                <form
                  onSubmit={updateFormik.handleSubmit}
                  className="space-y-6"
                >

                  {/* Income */}

                  <div>

                    <label
                      htmlFor="update-income"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Income
                    </label>

                    <input
                      id="update-income"
                      name="income"
                      min="0"
                      type="number"
                      placeholder="Enter your updated income"
                      value={updateFormik.values.income}
                      onChange={updateFormik.handleChange}
                      onBlur={updateFormik.handleBlur}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:text-base"
                    />

                  </div>

                  {/* Duration */}

                  <div>

                    <label
                      htmlFor="update-duration"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Duration
                    </label>

                    <select
                      id="update-duration"
                      name="duration"
                      value={updateFormik.values.duration}
                      onChange={updateFormik.handleChange}
                      onBlur={updateFormik.handleBlur}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:text-base"
                    >

                      <option value="" disabled>
                        Select duration
                      </option>

                      <option value="weekly">
                        Weekly
                      </option>

                      <option value="monthly">
                        Monthly
                      </option>

                      <option value="annually">
                        Annually
                      </option>

                    </select>

                  </div>

                  {/* Update Submit */}

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 sm:py-4 sm:text-base"
                  >
                    Update Income
                  </button>

                </form>
              </>
            )}

          </div>

        </section>

      </main>
    </div>
  );
};

export default IncomeForm;