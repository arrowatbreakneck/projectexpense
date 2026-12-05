import { BrowserRouter,Route,Routes } from 'react-router-dom'
import './App.css'
import Home from './components/home'
import CreateExpense from './components/Createexpenseform'
import ProfilePage from './components/profilepage'
import CreateBudget from './components/budgeting'
import FinancePlanning from './components/financeplanning'
import DisplayExpense from './components/displayExpense'
import FinancialReport from './components/financial Report'
import IncomeForm from './components/incomepage'
import DisplayBudget from './components/displaybudgets'
import IntroPage from './components/intro'
import DisplayGoals from './components/Goals'
import ReccuringExpense from './components/reccuring'
import DisplayReccuringExpense from './components/displayreccurings.js'
function App() {
  

  return (
    <>
    <BrowserRouter>

<Routes>
  <Route path= "/" element = {<IntroPage/>}/>
  <Route path= "/home" element = {<Home/>}/>
  <Route path="/CreateExpense" element={<CreateExpense />} />
  <Route path = "/profilePage" element = {<ProfilePage/>} />
  <Route path = "/CreateBudget" element = {<CreateBudget/>} />
  <Route path = "/displaybudget" element = {<DisplayBudget/>} />
  <Route path = "/finplanning"  element = {<FinancePlanning/>}/>
<Route path = "/displayingExpense"  element = {<DisplayExpense/>}/>
<Route path = "/financialReport" element = {<FinancialReport/>}/>
<Route path = "/addingincome" element = {<IncomeForm/>}/>
<Route path = "/Goals" element = {<DisplayGoals/>}/>
<Route path = "/reccExp" element = {<ReccuringExpense/>}/>
<Route path = "/getrecc" element = {<DisplayReccuringExpense/>}/>




</Routes>

    </BrowserRouter>
      
    </>
  )
}

export default App
