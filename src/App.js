import { useEffect, useState } from "react";
import "./App.scss";
import LoginForm from "./components/LoginForm";
import Time from "./components/TIme";
import MainPage from "./components/MainPage";
import Weather from "./components/Weather";
import Theme from "./components/Theme";

const App = () => {
  const USER_KEY = "user_name";
  const [user,setUser] = useState('');
  //처음에 시작하자마자 user_name을 읽어와야 함
  useEffect(()=>{
    const saved = localStorage.getItem(USER_KEY);
    if(saved){
      setUser(saved);
    }
  },[]);
  const handleLogin = (data)=>{
    localStorage.setItem(USER_KEY,data);
    setUser(data);
  }
  const handleLogout = ()=>{
    localStorage.removeItem(USER_KEY);
    setUser('');
  }
  return (
    <div className="app">
      <Theme />
      <Weather />
      <Time />
      {
        user ? (<MainPage user={user} onLogout={handleLogout}/>) : (<LoginForm onLogin={handleLogin}/>)
      }
    </div>
  );
};

export default App;