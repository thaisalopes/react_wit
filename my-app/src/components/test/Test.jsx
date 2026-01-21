import React from 'react'
import { useState } from 'react'

const Test = (address) => {
    const students = [
        {id: 1, firstname: "Ola", role: "Web Developer"},
        {id: 2, firstname: "Pooja", role: "Web Designer"}
    ]

    //const [variable, setVariableFunc] = useState(initialValue)
    const [course, setCourse] = useState()

    return (
        <>
            <p>This address {address} is from the user profile</p>
            <ul>
                <li>{course.emailAddress}</li>
            </ul>


        <p>Student Data</p>
        <ul>
            {
                students.map((student)=>{
                    return (
                       <li> {student.name} with id {student.id} is {student.role}</li> 
                    )
                })
            }
        </ul>
        </>

    )

}



export default Test

//Props and states

// Props = properties - input that is passed down from parent to child
// State - variables that are defined and managed inside of a component

//props

