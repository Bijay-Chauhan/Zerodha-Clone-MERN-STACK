import React from "react";
import "../../styles/productRightSection.css";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container right-section">
      <div className="row">
        <div className="col-6 p-3 product-content">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a href={learnMore}>Learn More</a>
          </div>
        </div>
        <div className="col-6 product-image">
          <img src={imageURL} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
