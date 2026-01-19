import '../scss/molecules/text-images.scss'
import '../scss/molecules/grid.scss'

export default function TextImages({title, subtitle, description, textButton, image1, altImage1, image2, altImage2, image3, altImage3, settings}){

    return (

        <section className={`module_text_image_fullwidth mg-custom--flex ${settings}`}>
            <div className="container-fluid">
                <div className="row">
                    <div className="col">
                        <div className="grid">

                            <div className="grid-col">
                                <div className="grid-col-box">
                                    <div className="grid-col-box-container">
                                        <div className="text-block left">
                                            <h1 className="text-size--2xl text-family--anton">
                                                {title}
                                            </h1>
                                            <h2 className="text-size--m">
                                                {subtitle}
                                            </h2>
                                            <div className="text-block__description">
                                                <p>
                                                    {description}
                                                </p>
                                            </div>
                                            <a href="/contacto" className="btn btn-fill--gray">
                                                {textButton}
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid-col">
                                <div className="grid-col-image grid-col-image--collage">
                                    <div className="image-text__right image-text__right--images-fullwidth">
                                        <div className="image-text__right--images-left">
                                            <img data-src={image1} src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" alt={altImage1} className="lazy" />
                                        </div>
                                        <div className="image-text__right--images-right">
                                            <div><img data-src={image2} src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" alt={altImage2} className="lazy" /></div>
                                            <div><img data-src={image3} src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA="  alt={altImage3} className="lazy" /></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
            <div className="mask-color" style={{ backgroundColor: "#ffffff" }}></div>
        </section>

    )


}

