import { useEffect, useState } from "react";

function Counter(){
    let [count,setCount] = useState(0);
    //useEffect(()=>{console.log(count)},[count])
    useEffect(() => {
        console.log(count)
        return () => {
            console.log("Unmounting")
        }
    },[count])
    function Increment(){
         setCount(count++)
     }
    function Decremet(){
        setCount(count--)
    }
    function Reset(){
        setCount(0)
    }
    return(
        <>
            <h1>{count}</h1>
            <button onClick={Increment}>Increment</button>
            <button onClick={Decremet}> Decremet</button>
            <button onClick={Reset}> Reset</button>
            {count>10 && <p>Count is greater than 10</p>}
        </>
    );
}export default Counter



// function Counter() {
//     let [color, setColor] = useState("white");
//     function Red() {
//         setColor("red");
//     }
//     function Blue() {
//         setColor("blue");
//     }
//     function Green() {
//         setColor("green");
//     }
//     return (
//         <div color={{ backgroundColor: color }}>
//             <button onClick={Red}>Red</button>
//             <button onClick={Blue}>Blue</button>
//             <button onClick={Green}>Green</button>

//         </div>
//     );
// }
// export default Counter;

// import { useState } from "react";
// function Counter() {
//   const [text, setText] = useState("");
//   return (
//     <div>
//       <input
//         type="text"
//         onChange={(e) => setText(e.target.value)}
//       />
//       <p>Count: {text.length}</p>
//       {text.length < 3 && <p>Enter more characters</p>}
//     </div>
//   );
// }
// export default Counter;
