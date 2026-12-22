import React from "react";
import "../../styles/productLeftSection.css";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container left-section">
      <div className="row">
        <div className="col-6 p-3 product-image">
          <img src={imageURL} />
        </div>
        <div className="col-6 product-content">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div className="product-links">
            <a href={tryDemo}>Try Demo</a>
            <a href={learnMore}>Learn More</a>
          </div>
          <div className="store-links">
            <a href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg" />
            </a>
            <a href={appStore}>
              <img src="media/images/appstoreBadge.svg" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
