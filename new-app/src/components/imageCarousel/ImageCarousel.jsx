import {useState} from "react"
import "./ImageCarousel.css";
import image1 from "../../images/image-product-1.jpg";
import image2 from "../../images/image-product-2.jpg";
import image3 from "../../images/image-product-3.jpg";
import image4 from "../../images/image-product-4.jpg";
import image1thumbnail from "../../images/image-product-1-thumbnail.jpg"
import image2thumbnail from "../../images/image-product-2-thumbnail.jpg"
import image3thumbnail from "../../images/image-product-3-thumbnail.jpg"
import image4thumbnail from "../../images/image-product-4-thumbnail.jpg"


const images = [
    {id: 1, thumbnail: image1thumbnail, actualImage: image1},
    {id: 2, thumbnail: image2thumbnail, actualImage: image2},
    {id: 3, thumbnail: image3thumbnail, actualImage: image3},
    {id: 4, thumbnail: image4thumbnail, actualImage: image4}
]
function ImageCarousel(){

    // const [stateValue, setStateValue] = useState(initialValue);
    // const [currentImage, setCurrentImage]

    // equivalent code if we were writing plain javascript would be:
    // let stateValue = initialValue;
    // function setStateValue() {
    //     stateValue = newValue
    // }

    const [currentImage, setCurrentImage] = useState(image1);


    return (
        <>
            <div>
                <img src={currentImage} style={{height: "300px", width: "300px", borderRadius: "10px", marginLeft: "50px"}}/>
            </div>
            <div style={{marginLeft: "40px"}}>
                {images.map(image => {
                    return <img className="imagethumbnail" src={image.thumbnail} alt="product image" key={image.id} onClick={()=>setCurrentImage(image.actualImage)}/>
                })}
            </div>
        </>
    )
}

export default ImageCarousel;