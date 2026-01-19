import '../scss/molecules/text-block.scss'

export default function Outstanding({description, textBtn, urlBtn}){

    return(

        <section className="module_outstanding_block bg-light color-mode--white u-pt-xl u-pb-2xl">
            <div className="container">
                <div className="row u-px-contain">
                <div className="col">
                    <div className="text-block text-block--center">
                        <div className="text-block__description text-size--xl">
                            {description}
                        </div>
                        <a href={urlBtn} className="btn text-size--s btn-size--xl u-mt-xs">
                            {textBtn}
                        </a>
                    </div>
                </div>
                </div>
            </div>
            <div className="mask-color" style={{ backgroundColor: "#0068B9" }}></div>
        </section>

    )
}