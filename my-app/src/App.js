import logo from './logo.svg';
import './App.css';
import UserProfile from "./components/userprofile/UserProfile";
import TestFunction from './components/test/TestFunction';
import Test from './components/test/Test';
import ChildComponent from './components/childComponent/ChildComponent';
import ParentComponent from './components/parentComponent/ParentComponent';
import Feedback from './components/feedback/Feedback';

function App() {
  return (
    <div className="App">
      <Feedback/>
      {/* <ParentComponent writtennumber="one"/>
      <ParentComponent writtennumber="ten"/>
      <TestFunction/>
      <Test />
      <ChildComponent number={5} writtennumber="five"/> */}
    </div>
  );
}

export default App;
