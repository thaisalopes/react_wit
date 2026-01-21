import { useState } from "react";

// let Feedback = () => {
//     const [newFeedback, setNewFeedback] = useState({
//         rating: 5,
//         isPositive: "true",
//         noOfFeedback: 10
// })

// const updateFeedbackFunction = () =>{
//     setNewFeedback({
//       rating: 6,
//       isPositive: "false",
//       noOfFeedback: 12
//     })
// }

//     return (
//         <>
//         <p>This is a Feedback Section</p>
//         <div>
//             <p>Rating: {newFeedback.rating}</p>
//             <p>Positive Response: {newFeedback.isPositive}</p>
//             <p>noOfFeedback: {newFeedback.noOfFeedback}</p>
//             <button onClick={updateFeedbackFunction}>Update Feedback</button>
//         </div>
//         </>
//     )
// }

// export default Feedback;

const Counter = () => {
  const [count, setNewCount] = useState({ 
    counter: 0 
});

  const updateCounterFunction = () => {
    setNewCount(prevCount => ({
      counter: prevCount.counter + 1
    }));
  };

  return (
    <div>
      <p>Count: {count.counter}</p>
      <button onClick={updateCounterFunction}>Update Counter</button>
    </div>
  );
};

export default Counter;
//create a counterComponent - number displayed on the screen
// a button, onclick of the button, add one to the counter