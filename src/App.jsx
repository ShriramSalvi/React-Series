import React from "react";
import Heading from "./Components/Heading";
import Button from "./Components/Button";
import "./App.css"


let btnArray=['1','2','3','4','5','6','7','8','9','0','+','-','*','/','='];
function App(){
    return(<>
    <Heading/>
    <div className="Calculator">
     <input className="ip" type="text"/>
     <div className="btnContainer">
        <Button btArray={btnArray}/>
      </div>
    </div>
    </>);
}


export default App;