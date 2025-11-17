import logo from "./logo.svg";
import "./App.css";
import TopNav from "./components/TopNav/TopNav";
import CatNav from "./components/catnav";
import MainComponent from "./components/MainComponent/MainComponent";

function App() {
  return (
    <div className="App">
      <TopNav />
      <CatNav />
      <MainComponent />
    </div>
  );
}

export default App;
