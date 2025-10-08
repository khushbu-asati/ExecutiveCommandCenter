import './App.css';
import Header from './modules/Header/header';
import SubHeader from './modules/Header/subHeader';
import TabsRoot from './modules/Tabs';

function App() {
  return (
    <div className="App bg-[#f6f8fc]">
      <Header />
      <SubHeader />
      <TabsRoot />
    </div>
  );
}

export default App;
