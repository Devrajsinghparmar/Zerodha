import React from 'react'

function LeftSection({ imageUrl, productName, productDescription, tryDemo, learnMore, googlePlayLink, appStore }) {
    return (
        <div className="container ">
            <div className="row  ">
                <div className="col-6 ">
                    <img src={imageUrl} />
                </div>

                <div className="col-6 p-5 mb-5">
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div className="mt-4 p-3 ">
                        <a href="{tryDemo}" style={{ textDecoration: "none" }}>Try Demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i> </a>
                        <a href={learnMore} style={{ marginLeft: "50px" ,textDecoration: "none" }} > Learn More<i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    </div>
                    <div className="mt-2 ">
                        <a href="{googlePlay}"><img src="media\googlePlayBadge.svg" /></a>
                        <a href="{appStor}"><img src="media/appstoreBadge.svg" style={{ marginLeft: "50px" }} /></a>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default LeftSection