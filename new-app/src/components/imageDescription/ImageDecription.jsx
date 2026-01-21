import "./ImageDescription.css"

let ImageDescription = ({tag, title, description, salesprice, salesdiscount, price}) => {
    return (
        <section className="imagedescriptionsection">
            <div className="imagedescriptioncontainer">
                <p1 className="tag">{tag}</p1>
                <h1 className="title">{title}</h1>
                <p className="description">{description}</p>
                <div>
                    <span className="salesprice">${salesprice}</span><br /><br />
                    <span className="salesdiscount">{salesdiscount}</span>
                </div>
                <p className="price">${price}</p>
            </div>
        </section>
    )
}

export default ImageDescription;

// <>
        //     <section id="image-description" style={{display: "flex", flexDirection: "row", flexWrap: "wrap", maxWidth: "1000px", maxHeight: "100px"}}>
        //         <div id="brand" style={{display: "flex", flexDirection: "column-reverse"}}>
        //             <h2>SNEAKER COMPANY</h2>
        //         </div>
        //         <div id="productTitle">
        //             <h1>Fall Limited Edition Sneakers</h1>
        //         </div>
        //         <div id="imageDescription">
        //             <p>
        //                 These low-profile sneakers are your perfect casual wear companion. 
        //                 Featuring a durable rubber outer sole, they'll withstand everything the weather can offer.
        //             </p>
        //         </div>
        //         <div id="productPrice"></div>
        //     </section>
        // </>