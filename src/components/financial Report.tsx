import { useCallback, useEffect, useState } from "react";
import {  useNavigate } from "react-router-dom";
import {
  FaRedo,
  FaChartPie,
  FaWallet,
  FaFileAlt,
  
  FaReceipt,
 
} from "react-icons/fa";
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

interface NormalizedExpense {
  amount: number;
  category: string;
  date: Date;
}

interface ExpenseResponse {
  expenses?: Expense[];
  data?: Expense[];
  result?: Expense[];
}

interface IncomeResponse {
  income?: number | string;
  amount?: number | string;
  duration?: string;
  data?: IncomeResponse | number | string;
  result?: IncomeResponse | number | string;
}

interface IncomeDetails {
  amount: number;
  duration: string;
}

interface ReportData {
  income: number;
  totalExpense: number;
  remaining: number;
  expensePercentage: number;
  categoryData: { category: string; amount: number }[];
  monthlyData: { month: string; expense: number }[];
  period: string;
  periodDescription: string;
}

interface Advice {
  icon: string;
  title: string;
  message: string;
  color: string;
}

const COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#06b6d4",
  "#ef4444",
  "#64748b",
];

const currency = (value: number) =>
  `₹${Math.abs(value).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const normalizeDuration = (value: string) => {
  const duration = value.toLowerCase().trim().replace(/[_\s]+/g, "-");

  if (["day", "daily", "per-day"].includes(duration)) return "daily";
  if (["week", "weekly", "per-week"].includes(duration)) return "weekly";
  if (["month", "monthly", "per-month"].includes(duration)) return "monthly";
  if (["quarter", "quarterly", "per-quarter"].includes(duration)) return "quarterly";
  if (["half-year", "half-yearly", "halfyearly", "semi-annual", "semi-annually"].includes(duration)) return "half-yearly";
  if (["year", "yearly", "annual", "annually", "per-year"].includes(duration)) return "yearly";

  // Keep the report usable if the saved duration uses an unrecognised label.
  return "monthly";
};

const getPeriodRange = (durationValue: string) => {
  const duration = normalizeDuration(durationValue);
  const now = new Date();
  const start = new Date(now);
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);

  let period = "Monthly";
  let periodDescription = "Current calendar month";

  switch (duration) {
    case "daily":
      start.setHours(0, 0, 0, 0);
      period = "Daily";
      periodDescription = "Today";
      break;
    case "weekly": {
      const daysSinceMonday = (now.getDay() + 6) % 7;
      start.setDate(now.getDate() - daysSinceMonday);
      start.setHours(0, 0, 0, 0);
      period = "Weekly";
      periodDescription = "This week (Monday–today)";
      break;
    }
    case "quarterly": {
      const quarterStartMonth = Math.floor(now.getMonth() / 3) * 3;
      start.setMonth(quarterStartMonth, 1);
      start.setHours(0, 0, 0, 0);
      period = "Quarterly";
      periodDescription = "Current calendar quarter";
      break;
    }
    case "half-yearly": {
      start.setMonth(now.getMonth() < 6 ? 0 : 6, 1);
      start.setHours(0, 0, 0, 0);
      period = "Half-yearly";
      periodDescription = "Current half-year";
      break;
    }
    case "yearly":
      start.setMonth(0, 1);
      start.setHours(0, 0, 0, 0);
      period = "Yearly";
      periodDescription = "Current calendar year";
      break;
    default:
      start.setDate(1);
      start.setHours(0, 0, 0, 0);
      period = "Monthly";
      periodDescription = "Current calendar month";
  }

  return { start, end, period, periodDescription, duration };
};

const FinancialReport = () => {
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
   const navigate = useNavigate();

  const normalizeExpenses = (
    response: ExpenseResponse | Expense[]
  ): NormalizedExpense[] => {
    let expenses: Expense[] = [];

    if (Array.isArray(response)) expenses = response;
    else if (Array.isArray(response?.expenses)) expenses = response.expenses;
    else if (Array.isArray(response?.data)) expenses = response.data;
    else if (Array.isArray(response?.result)) expenses = response.result;

    return expenses
      .map((expense) => {
        const amount = Number(
          expense.amount ?? expense.expenseAmount ?? expense.price ?? expense.cost ?? 0
        );
        const rawDate = expense.date ?? expense.expenseDate ?? expense.createdAt;
        const date = rawDate ? new Date(rawDate) : new Date(NaN);

        return {
          amount: Number.isFinite(amount) ? amount : 0,
          category: String(
            expense.category ?? expense.expenseCategory ?? expense.type ?? "Other"
          ),
          date,
        };
      })
      .filter(
        (expense) =>
          expense.amount > 0 && Number.isFinite(expense.date.getTime())
      );
  };

  const fetchExpenses = async () => {
    const token = localStorage.getItem("token");
    const response = await fetch(
      "https://backend-projectexpense.onrender.com/api/exp/displayingExpense",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) throw new Error("Unable to fetch expenses");
    return response.json();
  };

  const fetchIncome = async (): Promise<IncomeResponse | number | string> => {
    const token = localStorage.getItem("token");
    const response = await fetch("https://backend-projectexpense.onrender.com/api/income/getIncome", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error("Unable to fetch income");
    return response.json();
  };

  const extractIncome = (
    response: IncomeResponse | number | string
  ): IncomeDetails => {
    if (typeof response === "number" || typeof response === "string") {
      return { amount: Number(response) || 0, duration: "monthly" };
    }

    let incomeData: IncomeResponse = response;
    if (incomeData.data && typeof incomeData.data === "object") {
      incomeData = incomeData.data as IncomeResponse;
    } else if (incomeData.result && typeof incomeData.result === "object") {
      incomeData = incomeData.result as IncomeResponse;
    }

    const amount = Number(incomeData.income ?? incomeData.amount ?? 0);
    return {
      amount: Number.isFinite(amount) ? amount : 0,
      duration: String(incomeData.duration ?? "monthly"),
    };
  };

  const buildTrendData = (
    expenses: NormalizedExpense[],
    range: ReturnType<typeof getPeriodRange>
  ) => {
    const buckets = new Map<string, number>();
    const { start, end, duration } = range;

    const addBucket = (key: string) => {
      if (!buckets.has(key)) buckets.set(key, 0);
    };

    if (duration === "daily") {
      addBucket("Today");
    } else if (duration === "weekly") {
      for (let i = 0; i < 7; i += 1) {
        const date = new Date(start);
        date.setDate(start.getDate() + i);
        if (date <= end) addBucket(date.toLocaleDateString("en-IN", { weekday: "short" }));
      }
    } else if (duration === "monthly") {
      const daysInMonth = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
      for (let day = 1; day <= Math.min(daysInMonth, end.getDate()); day += 1) {
        addBucket(String(day));
      }
    } else {
      const monthCount = duration === "quarterly" ? 3 : duration === "half-yearly" ? 6 : 12;
      for (let i = 0; i < monthCount; i += 1) {
        const date = new Date(start.getFullYear(), start.getMonth() + i, 1);
        if (date <= end) addBucket(date.toLocaleDateString("en-IN", { month: "short" }));
      }
    }

    expenses.forEach((expense) => {
      let key = "";
      if (duration === "daily") key = "Today";
      else if (duration === "weekly") key = expense.date.toLocaleDateString("en-IN", { weekday: "short" });
      else if (duration === "monthly") key = String(expense.date.getDate());
      else key = expense.date.toLocaleDateString("en-IN", { month: "short" });

      buckets.set(key, (buckets.get(key) ?? 0) + expense.amount);
    });

    return Array.from(buckets.entries()).map(([month, amount]) => ({
      month,
      expense: Number(amount.toFixed(2)),
    }));
  };

  const generateReport = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [expenseResponse, incomeResponse] = await Promise.all([
        fetchExpenses(),
        fetchIncome(),
      ]);

      const allExpenses = normalizeExpenses(expenseResponse);
      const incomeDetails = extractIncome(incomeResponse);
      const income = incomeDetails.amount;
      const range = getPeriodRange(incomeDetails.duration);

      const expenses = allExpenses.filter(
        (expense) => expense.date >= range.start && expense.date <= range.end
      );

      const totalExpense = expenses.reduce(
        (total, expense) => total + expense.amount,
        0
      );

      const categoryMap: Record<string, number> = {};
      expenses.forEach((expense) => {
        categoryMap[expense.category] =
          (categoryMap[expense.category] ?? 0) + expense.amount;
      });

      const categoryData = Object.entries(categoryMap)
        .map(([category, amount]) => ({
          category,
          amount: Number(amount.toFixed(2)),
        }))
        .sort((a, b) => b.amount - a.amount);

      const remaining = income - totalExpense;
      const expensePercentage = income > 0 ? (totalExpense / income) * 100 : 0;

      setReportData({
        income,
        totalExpense,
        remaining,
        expensePercentage,
        categoryData,
        monthlyData: buildTrendData(expenses, range),
        period: range.period,
        periodDescription: range.periodDescription,
      });
    } catch (err) {
      console.error(err);
      setError(
        "Unable to load your financial report.Add your income to check your financial report or Please check your backend/API connection and try again.you can add income in your profilepage"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const handleNavigation = (label: string) => {
    const routes: Record<string, string> = {
      "Recurring Expense": "/getrecc",
      "Budgeting": "/displaybudget",
      "Financial Planning": "/Goals",
      "All expenses": "/CreateExpense",
      "Financial Report": "/financialReport"
    };

    const route = routes[label];
    if (route) navigate(route);
  };

  useEffect(() => {
    void generateReport();
  }, [generateReport]);

  const getAdvice = (): Advice[] => {
    if (!reportData) return [];

    const percentage = reportData.expensePercentage;

    if (reportData.income <= 0) {
      return [
        {
          icon: "💡",
          title: "Add your income details",
          message:
            "Add a valid income amount and duration to unlock a meaningful comparison between your earnings and spending.",
          color: "from-indigo-500 to-violet-500",
        },
        {
          icon: "📊",
          title: "Keep tracking expenses",
          message:
            "Continue recording your expenses. Consistent tracking helps reveal spending patterns over time.",
          color: "from-sky-500 to-indigo-500",
        },
        {
          icon: "🎯",
          title: "Create a savings target",
          message:
            "Once your income is recorded, set aside a realistic savings target for each income period.",
          color: "from-violet-500 to-fuchsia-500",
        },
      ];
    }

    if (percentage >= 100) {
      return [
        {
          icon: "🚨",
          title: "Spending exceeds income",
          message:
            "Your expenses have reached or exceeded your income for this period. Review non-essential spending and prioritise upcoming necessities.",
          color: "from-red-500 to-rose-500",
        },
        {
          icon: "🧾",
          title: "Review your largest expense",
          message:
            "Use the category breakdown to identify your biggest spending area and look for practical ways to reduce it.",
          color: "from-orange-500 to-amber-500",
        },
        {
          icon: "🛟",
          title: "Protect your cash flow",
          message:
            "Plan essential payments first and avoid taking on new non-essential commitments until your spending is back within income.",
          color: "from-violet-500 to-purple-500",
        },
      ];
    }

    if (percentage >= 90) {
      return [
        {
          icon: "🚨",
          title: "Expenses are very high",
          message:
            "Most of your income is being used. Try reducing unnecessary spending and decide on a savings amount before discretionary purchases.",
          color: "from-red-500 to-rose-500",
        },
        {
          icon: "💰",
          title: "Start saving consistently",
          message:
            "Even a small amount saved at the beginning of each income period can help build financial stability.",
          color: "from-orange-500 to-amber-500",
        },
        {
          icon: "📉",
          title: "Review spending categories",
          message:
            "Check your category chart and focus first on the areas where a small reduction could make the biggest difference.",
          color: "from-violet-500 to-purple-500",
        },
      ];
    }

    if (percentage >= 70) {
      return [
        {
          icon: "⚠️",
          title: "Keep an eye on spending",
          message:
            "A substantial share of your income is going towards expenses. Leave room for savings and unexpected costs.",
          color: "from-yellow-500 to-orange-500",
        },
        {
          icon: "💵",
          title: "Build your savings habit",
          message:
            "Consider setting a realistic savings target for every income period and tracking your progress.",
          color: "from-indigo-500 to-blue-500",
        },
        {
          icon: "📊",
          title: "Track your categories",
          message:
            "Compare category totals and identify recurring expenses that could be adjusted.",
          color: "from-purple-500 to-fuchsia-500",
        },
      ];
    }

    return [
      {
        icon: "🎉",
        title: "A healthy financial balance",
        message:
          "Your expenses are currently below your income. Keep monitoring your spending to maintain this positive balance.",
        color: "from-green-500 to-emerald-500",
      },
      {
        icon: "💰",
        title: "Grow your savings",
        message:
          "Consider directing part of your remaining balance towards an emergency fund or a planned savings goal.",
        color: "from-blue-500 to-indigo-500",
      },
      {
        icon: "🎯",
        title: "Set your next milestone",
        message:
          "Turn your remaining balance into a clear financial goal and track your progress in future reports.",
        color: "from-violet-500 to-purple-500",
      },
    ];
  };

  const ratioWidth = Math.min(Math.max(reportData?.expensePercentage ?? 0, 0), 100);
  const ratioColor =
    (reportData?.expensePercentage ?? 0) >= 90
      ? "bg-rose-500"
      : (reportData?.expensePercentage ?? 0) >= 70
      ? "bg-amber-500"
      : "bg-indigo-500";

      const navItems = [
    { label: "Recurring Expense", icon: FaRedo },
    { label: "Budgeting", icon: FaWallet },
    { label: "Financial Planning", icon: FaChartPie },
     { label: "All expenses", icon: FaReceipt},
    { label: "Financial Report", icon: FaFileAlt },
   
  ];

  return (
    <div className="min-h-screen bg-[#f5f6ff] text-slate-800">
     <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">
             <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8">
               <div className="flex items-center gap-3">
                 <div >
                   {/* <FaChartPie /> */}
                 </div>
      
                 {/* <div> */}
                   {/* <h1 className="text-xl font-extrabold tracking-tight text-slate-800 sm:text-2xl">
                     Fina<span className="text-indigo-600">nsio</span>
                   </h1>
                   <p className="text-xs text-slate-500">
                     Your personal finance space
                   </p> */}
                      <a href="/profilePage" className="flex items-center gap-3">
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
                 </div>
               {/* </div> */}
      
              
               {/* Desktop navigation */}
               <nav className="hidden lg:flex flex-wrap items-center justify-end gap-2">
                 {navItems.map(({ label, icon: Icon }) => (
                   <button
                     key={label}
                     type="button"
                     onClick={() => handleNavigation(label)}
                     className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition duration-200 ${
                       label === "Financial Report"
                         ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 hover:-translate-y-0.5 hover:shadow-lg"
                         : "border border-slate-100 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                     }`}
                   >
                     <Icon className="text-base" />
                     <span>{label}</span>
                   </button>
                 ))}
               </nav>
     
            
              
               
             </div>
           </header>
     
           {/* Innovative floating dock for medium and small screens */}
           <nav
             aria-label="Main navigation"
             className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2 lg:hidden"
           >
             <div className="pointer-events-none absolute inset-x-8 bottom-3 h-12 rounded-full bg-indigo-500/20 blur-2xl" />
             <div className="relative mx-auto grid max-w-xl grid-cols-5 items-end gap-1 rounded-[1.8rem] border border-white/10 bg-slate-950/90 px-2 pb-2 pt-3 shadow-[0_12px_40px_rgba(15,23,42,0.35)] ring-1 ring-black/10 backdrop-blur-2xl">
     
               {navItems.map(({ label, icon: Icon }) => {
                 const routes: Record<string, string> = {
                   "Recurring Expense": "/getrecc",
                   Budgeting: "/displaybudget",
                   "Financial Planning": "/Goals",
                   "Financial Report": "/financialReport",
                   "Add Expense": "/CreateExpense",
                 };
                 const active = location.pathname === routes[label];
                 const isAddExpense = label === "Add Expense";
                 const shortLabel: Record<string, string> = {
                   "Recurring Expense": "Recurring",
                   Budgeting: "Budget",
                   "Financial Planning": "Planning",
                   "Financial Report": "Reports",
                   "Add Expense": "Add expense",
                 };
     
                 return (
                   <button
                     key={label}
                     type="button"
                     onClick={() => handleNavigation(label)}
                     aria-label={label}
                     aria-current={active ? "page" : undefined}
                     className={`group relative flex min-w-0 flex-col items-center justify-end gap-1.5 rounded-2xl px-0.5 py-1.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                       isAddExpense ? "-mt-8" : "min-h-[3.65rem]"
                     }`}
                   >
                     {isAddExpense ? (
                       <>
                         <span className="relative flex h-[3.65rem] w-[3.65rem] items-center justify-center rounded-[1.35rem] bg-gradient-to-br from-indigo-400 via-indigo-600 to-violet-700 text-2xl text-white shadow-[0_8px_24px_rgba(99,102,241,0.5)] ring-[5px] ring-slate-950 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_12px_30px_rgba(99,102,241,0.65)] group-active:scale-95">
                           <Icon />
                     
                         </span>
                         <span className="whitespace-nowrap text-[9px] font-bold tracking-wide text-indigo-200 sm:text-[10px]">
                           {shortLabel[label]}
                         </span>
                       </>
                     ) : (
                       <>
                         <span
                           className={`relative flex h-9 w-11 items-center justify-center rounded-2xl text-lg transition-all duration-300 ${
                             active
                               ? "bg-indigo-500/20 text-indigo-300 shadow-inner shadow-indigo-400/10"
                               : "text-slate-400 group-hover:-translate-y-0.5 group-hover:bg-white/5 group-hover:text-white"
                           }`}
                         >
                           <Icon />
                           {active && (
                             <span className="absolute -top-1 right-1 h-1.5 w-1.5 rounded-full bg-indigo-300 shadow-[0_0_8px_rgba(165,180,252,0.9)]" />
                           )}
                         </span>
                         <span
                           className={`max-w-full truncate text-[9px] font-semibold tracking-wide sm:text-[10px] ${
                             active ? "text-indigo-200" : "text-slate-400 group-hover:text-slate-200"
                           }`}
                         >
                           {shortLabel[label]}
                         </span>
                         <span
                           className={`h-0.5 rounded-full transition-all duration-300 ${
                             active ? "w-5 bg-indigo-400" : "w-0 bg-transparent"
                           }`}
                         />
                       </>
                     )}
                   </button>
                 );
               })}
             </div>
           </nav>

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <section className="mb-8 text-center sm:mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-indigo-500 sm:text-sm">
            Financial intelligence
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Your Financial Report
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            See how your spending compares with your income and make every financial decision with clarity.
          </p>
          {reportData && (
            <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 shadow-sm sm:px-5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
              <span className="truncate text-xs font-semibold text-indigo-700 sm:text-sm">
                {reportData.period} analysis · {reportData.periodDescription}
              </span>
            </div>
          )}
        </section>

        {loading && !reportData && (
          <div className="mx-auto max-w-xl rounded-3xl border border-indigo-50 bg-white p-9 text-center shadow-lg shadow-indigo-100/50">
            <div className="mx-auto mb-4 h-11 w-11 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">Preparing your financial snapshot</h2>
            <p className="mt-2 text-sm text-slate-500">Fetching your income and expense details...</p>
          </div>
        )}

        {error && !reportData && !loading && (
          <div className="mx-auto max-w-xl rounded-2xl border border-rose-200 bg-rose-50 p-5 text-center">
            <p className="font-semibold text-rose-700">We couldn't generate your report</p>
            <p className="mt-1 text-sm text-rose-600">{error}</p>
            <button onClick={() => void generateReport()} className="mt-4 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700">
              Try again
            </button>
          </div>
        )}

        {reportData && (
          <>
            {error && (
              <div className="mb-5 flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 sm:flex-row sm:items-center sm:justify-between">
                <span>{error}</span>
                <button onClick={() => void generateReport()} className="shrink-0 font-bold underline">Retry</button>
              </div>
            )}

            <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="group rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-100/60 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-500">Total income</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-lg font-bold text-emerald-600">₹</span>
                </div>
                <p className="break-words text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{currency(reportData.income)}</p>
                <p className="mt-2 text-xs text-slate-400">For this {reportData.period.toLowerCase()} period</p>
              </div>

              <div className="group rounded-2xl border border-rose-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-rose-100/60 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-500">Total expenses</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-xl font-bold text-rose-600">↘</span>
                </div>
                <p className="break-words text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{currency(reportData.totalExpense)}</p>
                <p className="mt-2 text-xs text-slate-400">{reportData.expensePercentage.toFixed(1)}% of your income</p>
              </div>

              <div className="group rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-100/60 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-500">Remaining balance</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-xl font-bold text-indigo-600">✓</span>
                </div>
                <p className={`break-words text-2xl font-extrabold tracking-tight sm:text-3xl ${reportData.remaining >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                  {reportData.remaining < 0 ? "−" : ""}{currency(reportData.remaining)}
                </p>
                <p className="mt-2 text-xs text-slate-400">{reportData.remaining >= 0 ? "Available after expenses" : "Expenses exceed income"}</p>
              </div>

              <div className="group rounded-2xl border border-violet-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-100/60 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-500">Expense ratio</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-lg font-bold text-violet-600">%</span>
                </div>
                <p className={`text-2xl font-extrabold tracking-tight sm:text-3xl ${reportData.expensePercentage >= 90 ? "text-rose-600" : reportData.expensePercentage >= 70 ? "text-amber-500" : "text-emerald-600"}`}>
                  {reportData.expensePercentage.toFixed(1)}%
                </p>
                <p className="mt-2 text-xs text-slate-400">Share of income spent</p>
              </div>
            </section>

            <section className="mb-7 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-indigo-500">Income utilization</p>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">Where your income stands</h2>
                </div>
                <p className="text-sm font-semibold text-slate-500">{reportData.expensePercentage.toFixed(1)}% spent</p>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full transition-all duration-700 ${ratioColor}`} style={{ width: `${ratioWidth}%` }} />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
                <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-indigo-500" /> Expenses: {currency(reportData.totalExpense)}</span>
                <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Remaining: {currency(reportData.remaining)}</span>
              </div>
            </section>

            <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              <div className="min-w-0 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-indigo-500">Spending breakdown</p>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">Expense by category</h2>
                  <p className="mt-1 text-sm text-slate-500">Understand which categories account for your spending.</p>
                </div>
                {reportData.categoryData.length > 0 ? (
                  <div className="h-[300px] w-full min-w-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={reportData.categoryData} dataKey="amount" nameKey="category" cx="50%" cy="48%" outerRadius="72%" innerRadius="48%" paddingAngle={3}>
                          {reportData.categoryData.map((item, index) => (
                            <Cell key={`${item.category}-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => currency(Number(value))} />
                        <Legend verticalAlign="bottom" height={35} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="flex h-[300px] items-center justify-center rounded-xl bg-slate-50 text-center text-sm text-slate-500">No expenses recorded for this period yet.</div>
                )}
              </div>

              <div className="min-w-0 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-indigo-500">Category comparison</p>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">Spending distribution</h2>
                  <p className="mt-1 text-sm text-slate-500">Compare the amount spent across each category.</p>
                </div>
                {reportData.categoryData.length > 0 ? (
                  <div className="h-[300px] w-full min-w-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={reportData.categoryData} margin={{ top: 8, right: 8, left: 0, bottom: 38 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9eaf5" />
                        <XAxis dataKey="category" angle={-25} textAnchor="end" interval={0} tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                        <Tooltip formatter={(value) => currency(Number(value))} />
                        <Bar dataKey="amount" name="Expense" fill="#6366f1" radius={[7, 7, 0, 0]} maxBarSize={48} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="flex h-[300px] items-center justify-center rounded-xl bg-slate-50 text-center text-sm text-slate-500">Category insights will appear when you add expenses.</div>
                )}
              </div>

              <div className="min-w-0 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
                <div className="mb-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-indigo-500">Spending activity</p>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">Expense trend</h2>
                  <p className="mt-1 text-sm text-slate-500">Follow how your expenses move through the {reportData.period.toLowerCase()} period.</p>
                </div>
                {reportData.monthlyData.length > 0 ? (
                  <div className="h-[320px] w-full min-w-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={reportData.monthlyData} margin={{ top: 10, right: 12, left: 0, bottom: 8 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9eaf5" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                        <Tooltip formatter={(value) => currency(Number(value))} />
                        <Line type="monotone" dataKey="expense" name="Expenses" stroke="#7c3aed" strokeWidth={3} dot={{ r: 4, fill: "#7c3aed", strokeWidth: 2, stroke: "#fff" }} activeDot={{ r: 7 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="flex h-[320px] items-center justify-center rounded-xl bg-slate-50 text-center text-sm text-slate-500">Your expense trend will appear here.</div>
                )}
              </div>
            </section>

            <section className="mt-9 sm:mt-11">
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">Smart insights</p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Financial advice for you</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Practical suggestions based on your income and spending for this period.</p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {getAdvice().map((advice, index) => (
                  <article key={index} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100/50">
                    <div className={`h-1.5 bg-gradient-to-r ${advice.color}`} />
                    <div className="p-5 sm:p-6">
                      <div className="mb-4 flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">{advice.icon}</span>
                        <span className="rounded-full bg-slate-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">Insight 0{index + 1}</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">{advice.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-500">{advice.message}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <div className="mt-9 flex justify-center">
              <button
                type="button"
                onClick={() => void generateReport()}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white px-6 py-3 text-sm font-bold text-indigo-700 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}>
                  <path d="M20 7v5h-5M4 17v-5h5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5.6 9a7 7 0 0 1 11.8-2L20 12M4 12l2.6 5a7 7 0 0 0 11.8-2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {loading ? "Refreshing report..." : "Refresh report"}
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default FinancialReport;
