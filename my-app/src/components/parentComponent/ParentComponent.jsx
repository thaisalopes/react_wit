import React from 'react';

const ParentComponent = ({ writtennumber }) => {
    const numbers = [
        { id: 1, number: 1 },
        { id: 2, number: 10 },
    ];

    return (
        <>
            <p>Numbers</p>
            <ul>
                {numbers.map((item) => {
                    return (
                        <li key={item.id}>
                            {item.number} with id {item.id} is {writtennumber}
                        </li>
                    );
                })}
            </ul>
        </>
    );
};

export default ParentComponent;


//Props and states

// Props = properties - input that is passed down from parent to child
// State - variables that are defined and managed inside of a component

//props

