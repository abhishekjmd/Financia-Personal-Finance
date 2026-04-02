import { subDays, subMonths, format } from "date-fns";

export const CATEGORIES = {
  Food: { icon: "🍽️", color: "#e8803a" },
  Transport: { icon: "🚗", color: "#3a8ee8" },
  Shopping: { icon: "🛍️", color: "#9b3ae8" },
  Housing: { icon: "🏠", color: "#3ae8c8" },
  Entertainment: { icon: "🎬", color: "#e83a6e" },
  Health: { icon: "💊", color: "#3ae868" },
  Utilities: { icon: "⚡", color: "#e8d43a" },
  Education: { icon: "📚", color: "#3a5ae8" },
  Salary: { icon: "💼", color: "#4ade80" },
  Freelance: { icon: "💻", color: "#67e8f9" },
  Investment: { icon: "📈", color: "#a3e635" },
  Other: { icon: "📦", color: "#a8a29e" },
};

const rand = (min, max) => Math.round((Math.random() * (max - min) + min) * 100) / 100;
let idCounter = 1;

function makeTx(date, type, category, description, amount) {
  return {
    id: `tx-${idCounter++}`,
    date: format(date, "yyyy-MM-dd"),
    type,
    category,
    description,
    amount,
  };
}

export const INITIAL_TRANSACTIONS = [
  // --- Month 0 (current) ---
  makeTx(subDays(new Date(), 1), "income", "Salary", "Monthly Salary", 85000),
  makeTx(subDays(new Date(), 2), "expense", "Housing", "Rent Payment", 22000),
  makeTx(subDays(new Date(), 3), "expense", "Food", "Grocery Shopping", 3200),
  makeTx(subDays(new Date(), 4), "expense", "Food", "Restaurant Dinner", 1850),
  makeTx(subDays(new Date(), 5), "expense", "Transport", "Monthly Metro Pass", 800),
  makeTx(subDays(new Date(), 6), "income", "Freelance", "UI Design Project", 15000),
  makeTx(subDays(new Date(), 7), "expense", "Shopping", "New Headphones", 4500),
  makeTx(subDays(new Date(), 8), "expense", "Entertainment", "Netflix + Spotify", 650),
  makeTx(subDays(new Date(), 9), "expense", "Utilities", "Electricity Bill", 1200),
  makeTx(subDays(new Date(), 10), "expense", "Health", "Gym Membership", 1500),
  makeTx(subDays(new Date(), 11), "expense", "Food", "Swiggy Orders", 2100),
  makeTx(subDays(new Date(), 12), "income", "Investment", "Dividend Received", 3200),
  makeTx(subDays(new Date(), 13), "expense", "Transport", "Ola/Uber", 1100),
  makeTx(subDays(new Date(), 14), "expense", "Education", "Udemy Course", 799),
  makeTx(subDays(new Date(), 15), "expense", "Shopping", "Amazon Purchase", 2300),

  // --- Month 1 ---
  makeTx(subMonths(new Date(), 1), "income", "Salary", "Monthly Salary", 85000),
  makeTx(subDays(subMonths(new Date(), 1), 3), "expense", "Housing", "Rent Payment", 22000),
  makeTx(subDays(subMonths(new Date(), 1), 5), "expense", "Food", "Grocery Shopping", 2800),
  makeTx(subDays(subMonths(new Date(), 1), 7), "expense", "Shopping", "Clothing & Accessories", 5600),
  makeTx(subDays(subMonths(new Date(), 1), 8), "income", "Freelance", "React App Development", 22000),
  makeTx(subDays(subMonths(new Date(), 1), 10), "expense", "Entertainment", "Movie + Dinner", 1200),
  makeTx(subDays(subMonths(new Date(), 1), 12), "expense", "Utilities", "Internet + Mobile", 1500),
  makeTx(subDays(subMonths(new Date(), 1), 14), "expense", "Health", "Doctor Consultation", 800),
  makeTx(subDays(subMonths(new Date(), 1), 16), "expense", "Transport", "Petrol", 2200),
  makeTx(subDays(subMonths(new Date(), 1), 18), "expense", "Food", "Team Lunch", 3400),
  makeTx(subDays(subMonths(new Date(), 1), 20), "income", "Investment", "Mutual Fund Returns", 4500),
  makeTx(subDays(subMonths(new Date(), 1), 22), "expense", "Education", "Book Purchase", 450),

  // --- Month 2 ---
  makeTx(subMonths(new Date(), 2), "income", "Salary", "Monthly Salary", 85000),
  makeTx(subDays(subMonths(new Date(), 2), 2), "expense", "Housing", "Rent Payment", 22000),
  makeTx(subDays(subMonths(new Date(), 2), 4), "expense", "Food", "Grocery Shopping", 3100),
  makeTx(subDays(subMonths(new Date(), 2), 6), "income", "Freelance", "Logo Design", 8000),
  makeTx(subDays(subMonths(new Date(), 2), 8), "expense", "Shopping", "Electronics", 12000),
  makeTx(subDays(subMonths(new Date(), 2), 10), "expense", "Entertainment", "Concert Tickets", 2400),
  makeTx(subDays(subMonths(new Date(), 2), 12), "expense", "Utilities", "Electricity", 1100),
  makeTx(subDays(subMonths(new Date(), 2), 14), "expense", "Health", "Pharmacy", 650),
  makeTx(subDays(subMonths(new Date(), 2), 16), "expense", "Transport", "Flight Booking", 6500),
  makeTx(subDays(subMonths(new Date(), 2), 18), "expense", "Food", "Weekend Outing", 2800),
  makeTx(subDays(subMonths(new Date(), 2), 20), "income", "Investment", "Stock Profit", 6800),
  makeTx(subDays(subMonths(new Date(), 2), 22), "expense", "Other", "Miscellaneous", 1200),

  // --- Month 3 ---
  makeTx(subMonths(new Date(), 3), "income", "Salary", "Monthly Salary", 80000),
  makeTx(subDays(subMonths(new Date(), 3), 2), "expense", "Housing", "Rent Payment", 20000),
  makeTx(subDays(subMonths(new Date(), 3), 5), "expense", "Food", "Grocery & Dining", 4200),
  makeTx(subDays(subMonths(new Date(), 3), 8), "income", "Freelance", "Backend API Work", 18000),
  makeTx(subDays(subMonths(new Date(), 3), 10), "expense", "Shopping", "Festival Shopping", 8900),
  makeTx(subDays(subMonths(new Date(), 3), 12), "expense", "Entertainment", "OTT Subscriptions", 650),
  makeTx(subDays(subMonths(new Date(), 3), 15), "expense", "Utilities", "All Bills", 2800),
  makeTx(subDays(subMonths(new Date(), 3), 18), "expense", "Health", "Health Checkup", 3200),
  makeTx(subDays(subMonths(new Date(), 3), 20), "expense", "Education", "Online Course Bundle", 2499),
  makeTx(subDays(subMonths(new Date(), 3), 22), "income", "Investment", "FD Interest", 2100),

  // --- Month 4 ---
  makeTx(subMonths(new Date(), 4), "income", "Salary", "Monthly Salary", 80000),
  makeTx(subDays(subMonths(new Date(), 4), 3), "expense", "Housing", "Rent + Maintenance", 23500),
  makeTx(subDays(subMonths(new Date(), 4), 5), "expense", "Food", "Grocery", 2600),
  makeTx(subDays(subMonths(new Date(), 4), 7), "income", "Freelance", "Consulting", 12000),
  makeTx(subDays(subMonths(new Date(), 4), 9), "expense", "Transport", "Car Service", 4500),
  makeTx(subDays(subMonths(new Date(), 4), 12), "expense", "Shopping", "Home Decor", 6200),
  makeTx(subDays(subMonths(new Date(), 4), 15), "expense", "Entertainment", "Gaming", 1800),
  makeTx(subDays(subMonths(new Date(), 4), 18), "expense", "Utilities", "Internet", 999),
  makeTx(subDays(subMonths(new Date(), 4), 21), "income", "Investment", "Dividend", 1800),

  // --- Month 5 ---
  makeTx(subMonths(new Date(), 5), "income", "Salary", "Monthly Salary", 80000),
  makeTx(subDays(subMonths(new Date(), 5), 2), "expense", "Housing", "Rent Payment", 20000),
  makeTx(subDays(subMonths(new Date(), 5), 4), "expense", "Food", "Grocery & Dining", 3800),
  makeTx(subDays(subMonths(new Date(), 5), 6), "income", "Freelance", "Mobile App Project", 30000),
  makeTx(subDays(subMonths(new Date(), 5), 8), "expense", "Shopping", "Annual Wardrobe", 9500),
  makeTx(subDays(subMonths(new Date(), 5), 10), "expense", "Transport", "Travel Expenses", 5600),
  makeTx(subDays(subMonths(new Date(), 5), 12), "expense", "Health", "Insurance Premium", 8000),
  makeTx(subDays(subMonths(new Date(), 5), 15), "expense", "Entertainment", "Vacation", 14000),
  makeTx(subDays(subMonths(new Date(), 5), 18), "expense", "Utilities", "All Bills", 2200),
  makeTx(subDays(subMonths(new Date(), 5), 20), "income", "Investment", "Portfolio Growth", 5500),
].sort((a, b) => new Date(b.date) - new Date(a.date));
