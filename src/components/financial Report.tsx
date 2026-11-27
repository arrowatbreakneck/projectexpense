import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

const FinancialReport = () => {
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  interface Expense {
  amount?: number | string;
  expenseAmount?: number | string;
  price?: number | string;
  cost?: number | string;

  category?: string;
  expenseCategory?: string;
  type?: string;

  date?: string;
  expenseDate?: string;
  createdAt?: string;
}

interface ExpenseResponse {
  expenses?: Expense[];
  data?: Expense[];
  result?: Expense[];
}

interface IncomeResponse {
  income?: number | string;
  amount?: number | string;
  data?: {
    income?: number | string;
    amount?: number | string;
  } | number | string;
  result?: {
    income?: number | string;
    amount?: number | string;
  } | number | string;
}
interface ReportData {
  income: number;
  totalExpense: number;
  remaining: number;
  expensePercentage: number;
  categoryData: {
    category: string;
    amount: number;
  }[];
  monthlyData: {
    month: string;
    expense: number;
  }[];
  period: string;
}
  // --------------------------------------------------
  // Convert different possible API response structures
  // into a common expense format
  // --------------------------------------------------
  const normalizeExpenses = (response: ExpenseResponse | Expense[]) => {
    let expenses: Expense[] = [];

    if (Array.isArray(response)) {
      expenses = response;
    } else if (Array.isArray(response?.expenses)) {
      expenses = response.expenses;
    } else if (Array.isArray(response?.data)) {
      expenses = response.data;
    } else if (Array.isArray(response?.result)) {
      expenses = response.result;
    }

    return expenses
      .map((expense) => {
        const amount = Number(
          expense.amount ??
            expense.expenseAmount ??
            expense.price ??
            expense.cost ??
            0
        );

        const category =
          expense.category ??
          expense.expenseCategory ??
          expense.type ??
          "Other";

        const date =
          expense.date ??
          expense.expenseDate ??
          expense.createdAt ??
          new Date().toISOString();

        return {
          amount: Number.isFinite(amount) ? amount : 0,
          category: String(category),
          date: new Date(date),
        };
      })
      .filter((expense) => expense.amount > 0);
  };

  // --------------------------------------------------
  // Get expenses from backend
  // --------------------------------------------------
  const fetchExpenses = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:8000/api/exp/displayingExpense",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Unable to fetch expenses");
    }

    return response.json();
  };

  // --------------------------------------------------
  // Get income from backend
  // --------------------------------------------------
  const fetchIncome = async (): Promise<IncomeResponse | number | string> => {
    const token = localStorage.getItem("token");

    const response = await fetch("http://localhost:8000/income/showincome", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Unable to fetch income");
    }

    return response.json();
  };

  const extractIncome = (response: IncomeResponse | number | string): number => {
    if (typeof response === "number" || typeof response === "string") {
      return Number(response);
    }

    const possibleIncome =
      response?.income ??
      response?.amount ??
      (typeof response?.data === "object" ? response.data?.income ?? response.data?.amount : response?.data) ??
      (typeof response?.result === "object" ? response.result?.income ?? response.result?.amount : response?.result);

    const income = Number(possibleIncome);
    return Number.isFinite(income) ? income : 0;
  };

  // --------------------------------------------------
  // Generate report automatically when page opens
  // --------------------------------------------------
  const generateReport = async () => {
    setLoading(true);
    setError("");

    try {
      const [expenseResponse, incomeResponse] = await Promise.all([
        fetchExpenses(),
        fetchIncome(),
      ]);

      const expenses = normalizeExpenses(expenseResponse);
      const income = extractIncome(incomeResponse);

      // Calculate total expense
      const totalExpense = expenses.reduce(
        (total, expense) => total + expense.amount,
        0
      );

      // Category-wise expenses
      const categoryMap: Record<string, number> = {};

      expenses.forEach((expense) => {
        if (!categoryMap[expense.category]) {
          categoryMap[expense.category] = 0;
        }

        categoryMap[expense.category] += expense.amount;
      });

      const categoryData = Object.entries(categoryMap).map(
        ([category, amount]) => ({
          category,
          amount: Number(amount.toFixed(2)),
        })
      );

      // Monthly expenses
      const monthlyMap: Record<string, number> = {};

      expenses.forEach((expense) => {
        const month = expense.date.toLocaleString("default", {
          month: "short",
        });

        if (!monthlyMap[month]) {
          monthlyMap[month] = 0;
        }

        monthlyMap[month] += expense.amount;
      });

      const monthlyData = Object.entries(monthlyMap).map(
        ([month, amount]) => ({
          month,
          expense: Number(amount.toFixed(2)),
        })
      );

      // Remaining money
      const remaining = income - totalExpense;

      // Expense percentage
      const expensePercentage =
        income > 0 ? (totalExpense / income) * 100 : 0;

      setReportData({
        income,
        totalExpense,
        remaining,
        expensePercentage,
        categoryData,
        monthlyData,
        period: "Monthly",
      });
    } catch (err) {
      console.error(err);
      setError(
        "Unable to load your financial report. Please check your backend/API connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateReport();
  }, []);

  // --------------------------------------------------
  // Advice based on income vs expense
  // --------------------------------------------------
  const getAdvice = () => {
    if (!reportData) return [];

    const percentage = reportData.expensePercentage;

    if (percentage >= 90) {
      return [
        {
          icon: "🚨",
          title: "Expenses are very high",
          message:
            "Your expenses are very close to your income. Try reducing unnecessary spending and create a fixed savings amount before spending.",
          color: "from-red-500 to-rose-500",
        },
        {
          icon: "💰",
          title: "Start saving immediately",
          message:
            "Set aside a small amount as soon as your income arrives. Even saving 5–10% regularly can help build financial stability.",
          color: "from-orange-500 to-amber-500",
        },
        {
          icon: "📉",
          title: "Review your spending",
          message:
            "Check your category chart and identify the category where you are spending the most. Try reducing that expense first.",
          color: "from-violet-500 to-purple-500",
        },
      ];
    }

    if (percentage >= 70) {
      return [
        {
          icon: "⚠️",
          title: "Watch your spending",
          message:
            "A large portion of your income is going towards expenses. Try keeping some money aside before making discretionary purchases.",
          color: "from-yellow-500 to-orange-500",
        },
        {
          icon: "💵",
          title: "Build your savings",
          message:
            "Consider setting a savings target of around 10–20% of your income.",
          color: "from-indigo-500 to-blue-500",
        },
        {
          icon: "📊",
          title: "Track your categories",
          message:
            "Look at your category-wise spending and reduce unnecessary expenses from your highest spending category.",
          color: "from-purple-500 to-fuchsia-500",
        },
      ];
    }

    return [
      {
        icon: "🎉",
        title: "Good financial balance",
        message:
          "Your current expenses are comfortably below your income. Keep maintaining this spending pattern.",
        color: "from-green-500 to-emerald-500",
      },
      {
        icon: "💰",
        title: "Increase your savings",
        message:
          "Since you have money remaining after expenses, consider putting part of it into savings or an emergency fund.",
        color: "from-blue-500 to-indigo-500",
      },
      {
        icon: "🎯",
        title: "Set a savings goal",
        message:
          "Use the money you have left to create a specific financial goal and track your progress.",
        color: "from-violet-500 to-purple-500",
      },
    ];
  };

  const COLORS = [
    "#6366f1",
    "#8b5cf6",
    "#ec4899",
    "#f59e0b",
    "#10b981",
    "#06b6d4",
    "#ef4444",
  ];

  return (
    <div className="min-h-screen bg-[#f5f6ff]">
     
      <nav className="bg-[#111827] px-5 py-4 shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-lg font-bold text-white shadow-lg">
              F
            </div>

            <h1 className="text-xl font-bold tracking-wide text-white sm:text-2xl">
              Finansio
            </h1>
          </div>

          {/* Right buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => (window.location.href = "/")}
              className="rounded-lg border border-gray-600 px-3 py-2 text-sm font-medium text-gray-200 transition hover:bg-gray-700 sm:px-5"
            >
              <span className="hidden sm:inline">← Back</span>
              <span className="sm:hidden">←</span>
            </button>

            <button
              type="button"
              onClick={() => (window.location.href = "/home")}
              className="rounded-lg bg-gradient-to-r from-indigo-500 to-violet-600 px-3 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:from-indigo-600 hover:to-violet-700 sm:px-5"
            >
              <span className="hidden sm:inline">Home</span>
              <span className="sm:hidden">⌂</span>
            </button>
          </div>
        </div>
      </nav>

      {/* =====================================================
          MAIN
      ====================================================== */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* PAGE TITLE */}
        <div className="mb-7 text-center sm:mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-indigo-500">
            Financial Overview
          </p>

          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Financial Report
          </h2>

          <p className="mx-auto mt-2 max-w-2xl text-sm text-gray-500 sm:text-base">
            Understand your spending, compare it with your income and make
            smarter financial decisions.
          </p>
        </div>

        {/* =================================================
            REPORT
        ================================================== */}
        {loading && !reportData && (
          <div className="mx-auto max-w-xl">
            <div className="rounded-2xl bg-white p-8 text-center shadow-xl ring-1 ring-indigo-50">
              <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
              <h3 className="text-xl font-bold text-gray-900">
                Generating Your Financial Report
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Loading your income and expenses...
              </p>
            </div>
          </div>
        )}

        {error && !reportData && !loading && (
          <div className="mx-auto max-w-xl">
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          </div>
        )}

        {reportData && (
          <>
            {/* SUMMARY CARDS */}
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {/* Income */}
              <div className="rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-500">
                    Total Income
                  </span>

                  <div className="rounded-xl bg-green-100 px-3 py-2 text-green-600">
                    ₹
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900">
                  ₹{reportData.income.toLocaleString("en-IN")}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {reportData.period} income
                </p>
              </div>

              {/* Expenses */}
              <div className="rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-500">
                    Total Expenses
                  </span>

                  <div className="rounded-xl bg-red-100 px-3 py-2 text-red-600">
                    ↓
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900">
                  ₹{reportData.totalExpense.toLocaleString("en-IN")}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {reportData.expensePercentage.toFixed(1)}% of income
                </p>
              </div>

              {/* Remaining */}
              <div className="rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-500">
                    Remaining
                  </span>

                  <div className="rounded-xl bg-indigo-100 px-3 py-2 text-indigo-600">
                    ✓
                  </div>
                </div>

                <h3
                  className={`text-2xl font-bold ${
                    reportData.remaining >= 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  ₹{Math.abs(reportData.remaining).toLocaleString("en-IN")}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {reportData.remaining >= 0
                    ? "Available after expenses"
                    : "Over your income"}
                </p>
              </div>

              {/* Expense ratio */}
              <div className="rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-500">
                    Expense Ratio
                  </span>

                  <div className="rounded-xl bg-purple-100 px-3 py-2 text-purple-600">
                    %
                  </div>
                </div>

                <h3
                  className={`text-2xl font-bold ${
                    reportData.expensePercentage >= 90
                      ? "text-red-600"
                      : reportData.expensePercentage >= 70
                      ? "text-orange-500"
                      : "text-green-600"
                  }`}
                >
                  {reportData.expensePercentage.toFixed(1)}%
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Income used for expenses
                </p>
              </div>
            </div>

            {/* =================================================
                CHARTS
            ================================================== */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              {/* CATEGORY PIE CHART */}
              <div className="rounded-2xl bg-white p-5 shadow-md sm:p-6">
                <div className="mb-5">
                  <h3 className="text-lg font-bold text-gray-900">
                    Expense by Category
                  </h3>

                  <p className="text-sm text-gray-500">
                    See where most of your money is going.
                  </p>
                </div>

                {reportData.categoryData.length > 0 ? (
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={reportData.categoryData}
                          dataKey="amount"
                          nameKey="category"
                          cx="50%"
                          cy="50%"
                          outerRadius="70%"
                          innerRadius="40%"
                          paddingAngle={3}
                        >
                          {reportData.categoryData.map((_, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>

                        <Tooltip
                          formatter={(value) =>
                            `₹${Number(value).toLocaleString("en-IN")}`
                          }
                        />

                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="flex h-[300px] items-center justify-center text-sm text-gray-500">
                    No expense data available.
                  </div>
                )}
              </div>

              {/* CATEGORY BAR CHART */}
              <div className="rounded-2xl bg-white p-5 shadow-md sm:p-6">
                <div className="mb-5">
                  <h3 className="text-lg font-bold text-gray-900">
                    Category Spending
                  </h3>

                  <p className="text-sm text-gray-500">
                    Compare how much you spend in each category.
                  </p>
                </div>

                {reportData.categoryData.length > 0 ? (
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={reportData.categoryData}
                        margin={{
                          top: 10,
                          right: 10,
                          left: 0,
                          bottom: 40,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis
                          dataKey="category"
                          angle={-30}
                          textAnchor="end"
                          interval={0}
                        />

                        <YAxis />

                        <Tooltip
                          formatter={(value) =>
                            `₹${Number(value).toLocaleString("en-IN")}`
                          }
                        />

                        <Bar
                          dataKey="amount"
                          fill="#6366f1"
                          radius={[8, 8, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="flex h-[300px] items-center justify-center text-sm text-gray-500">
                    No expense data available.
                  </div>
                )}
              </div>

              {/* MONTHLY TREND */}
              <div className="rounded-2xl bg-white p-5 shadow-md sm:p-6 xl:col-span-2">
                <div className="mb-5">
                  <h3 className="text-lg font-bold text-gray-900">
                    Expense Trend
                  </h3>

                  <p className="text-sm text-gray-500">
                    Track how your expenses change over time.
                  </p>
                </div>

                {reportData.monthlyData.length > 0 ? (
                  <div className="h-[320px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={reportData.monthlyData}
                        margin={{
                          top: 10,
                          right: 20,
                          left: 0,
                          bottom: 10,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis dataKey="month" />

                        <YAxis />

                        <Tooltip
                          formatter={(value) =>
                            `₹${Number(value).toLocaleString("en-IN")}`
                          }
                        />

                        <Line
                          type="monotone"
                          dataKey="expense"
                          stroke="#7c3aed"
                          strokeWidth={3}
                          dot={{
                            r: 5,
                          }}
                          activeDot={{
                            r: 7,
                          }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="flex h-[320px] items-center justify-center text-sm text-gray-500">
                    No monthly expense data available.
                  </div>
                )}
              </div>
            </div>

            {/* =================================================
                FINANCIAL ADVICE
            ================================================== */}
            <section className="mt-8">
              <div className="mb-5">
                <p className="text-sm font-semibold uppercase tracking-wider text-indigo-500">
                  Personalized Advice
                </p>

                <h3 className="mt-1 text-2xl font-bold text-gray-900">
                  Financial Advice For You
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  These suggestions are based on your income and spending.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {getAdvice().map((advice, index) => (
                  <div
                    key={index}
                    className="group overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div
                      className={`h-2 bg-gradient-to-r ${advice.color}`}
                    />

                    <div className="p-5 sm:p-6">
                      <div className="mb-4 flex items-start justify-between">
                        <div className="text-3xl">{advice.icon}</div>

                        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                          Advice
                        </span>
                      </div>

                      <h4 className="text-lg font-bold text-gray-900">
                        {advice.title}
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-gray-600">
                        {advice.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* REFRESH REPORT */}
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={generateReport}
                disabled={loading}
                className="rounded-xl border border-indigo-200 bg-white px-6 py-3 text-sm font-semibold text-indigo-600 shadow-sm transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Refreshing Report..." : "↻ Refresh Report"}
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default FinancialReport;