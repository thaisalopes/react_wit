//JSX - javascript + html - looks like html but it is javascript
//your component returns a single element

import { useState } from "react";
import Test from "../test/Test";

// const UserProfile = (props) => {
//   return (
//     <>
//       <Test />
//       <p>This is {props.firstname}'s Profile</p>
//     </>
//   );
// };

let UserProfile = ({firstname}) => {
    const[address, setAddress] = useState("14 highland park");
    return(
        <>
        <Test address={address}/>
            This is {firstname}s Profile
        </>
    )
}



export default UserProfile;
