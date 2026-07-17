import "../App.css"

function Button({btArray}){
    
   return (<>
   {
    btArray.map((item)=>{
    return <button key={item} className="btn">{item}</button>;
    })
   }
    </>)
}

export default Button;