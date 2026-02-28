
import './App.css';
import Demo from'./Demo'
function App() {

  const obj ={
    name : "thirumaran",
    rollno : 21,
    dept : "IT"
  }

  const arr =[1,2,3,4,5,6]

  const arrobj =[
    {name : "sujaa" ,
      rollno : 110,
      dept : "it"
    },
    {
      name : "boopathi",
      rollno : "85",
      dept : "AIDS"
    },
    {
      name : "babu",
      rollno : 12,
      dept : "aids"
    },
    {
      name : "vimalraj",
      rollno : 16,
      dept :"aiml"
    }
  ]
  return (
      <div>
        {/* <Dynamic />
        <Home /> */}
       <Work test={obj} mode1={arr} mode2={arrobj} completed="false"/>
      </div>
    
  );
}
export default App;