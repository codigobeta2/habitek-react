import '../scss/molecules/grid.scss'

export default function TextImageFullwidth({title, subtitle, description, textBtn, urlBtn, image, settings, colorBackground}){

    return(

        <section className={`module_text_image_fullwidth mg-custom--flex  ${settings}`}>
            <div className="container-fluid">
                <div className="row">
                    <div className="col">
                        <div className="grid">
                            <div className="grid-col">
                                <div className="grid-col-box">
                                    <div className="grid-col-box-container">
                                        <div className="text-block text-block--left">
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
                                            <a href={urlBtn} className="btn btn-fill--gray">
                                                {textBtn}
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="grid-col">
                                <div className="grid-col-image">
                                    <img data-src={image} alt={title} className="lazy" src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA="/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mask-color" style={{backgroundColor:colorBackground}}></div>
        </section>

    )
}