import ParentComponent from "../parentComponent/ParentComponent";

let ChildComponent = ({ number, writtennumber }) => {
    return (
        <>
            <ParentComponent writtennumber={writtennumber} />
            <p>This is {number}</p>
        </>
    );
};

export default ChildComponent;
