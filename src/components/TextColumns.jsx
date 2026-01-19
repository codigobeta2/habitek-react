import '../scss/molecules/text-column.scss'

export default function TextColumns({title, description}){

    return (

       <section className="module_text_block_columns mg-custom--40-60 color-mode--white u-pt-2xl">
        <div className="container container--3xl">
            <div className="row u-px-contain">
            <div className="col">

                <div className="grid">
                <div className="grid-col left">
                    <h2 className="text-size--2xl text-family--anton">
                        {title}
                    </h2>
                </div>

                <div className="grid-col right">
                    <div className="text-block__description u-pt-4xs text-size--s">
                        <p>
                            {description}
                        </p>
                    </div>
                </div>
                </div>

            </div>
            </div>
        </div>

        <div className="mask-color" style={{ backgroundColor: "#0068B9" }}></div>
        </section>

    )
} 