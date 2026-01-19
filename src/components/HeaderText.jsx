import '../scss/molecules/header.scss'

export default function HeaderText({pretitle, title, description, btnText1, btnUrl1, btnText2, btnUrl2, image}){

    return(

        <section className="header-image-text color-mode--white align-center">
            <div className="container container--lg">
                <div className="row u-px-contain">
                    <div className="col">
                        <div className="text-block text-center">
                            <h3 className="text-size--xs">
                                {pretitle}
                            </h3>
                            <h1 className="text-size--8xl text-family--anton">
                                {title}
                            </h1>
                            <h2 className="text-size--m">
                                {description}
                            </h2>
                            <div className="text-block__controls">
                                <a href={btnUrl1} className="btn text-size--xs btn-size--xl">
                                    {btnText1}
                                </a>
                                <a href={btnUrl2} className="btn text-size--xs btn-size--xl">
                                    {btnText2}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mask-color" style={{ backgroundColor: "#00000026" }}></div>
            <img data-src={image} src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" alt="Imagen de fondo de cabecera" className="lazy mask-img" />
        </section>

    )
}