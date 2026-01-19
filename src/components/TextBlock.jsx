import '../scss/molecules/text-block.scss'

export default function TextBlock({title}){

    return(

        <section className="module_text_block color-mode--black u-pt-3xl u-pb-l">
            <div className="container">
                <div className="row u-px-contain">
                <div className="col">
                    <div className="text-block text-block--center box-size--md">
                        <h2 className="text-size--2xl">
                            {title}
                        </h2>
                    </div>
                </div>
                </div>
            </div>
            <div className="mask-color" style={{ backgroundColor: "#ffffff" }}></div>
        </section>

    )
}