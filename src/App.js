import "./App.css" 
import Card from "./day2/Card"

const App = () => {
  return (
    // 화면에 보여지는 영역 : JSX
    <div className="card-wrap">
    <Card file= 'DAY1'/>
    <Card file= 'DAY2'/>
    <Card file= 'KrewDay'/>
    </div>
  );
};
export default App;
