import ImageCarousel from "../imageCarousel/ImageCarousel"
import ImageDescription from "../imageDescription/ImageDecription"
import "./ProductDescription.css";

function ProductDescription() {
    return (
            <div className="productcontainer">
                <ImageCarousel />
                <ImageDescription tag="SNEAKERBRAND" title="Fall Limited Edition Sneakers" description="These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they'll withstand everything the weather can offer." salesprice={250} price={125} salesdiscount="50%"/>
            <button className="btn btn-primary">Hello</button>
            </div>
        )
}

export default ProductDescription;