import '../scss/molecules/card-group.scss'

export default function CardGroup({ cards }) {
  return (
    <section className="module_card_group bg-light color-dark image-height-md color-mode--white card-group--center card-group--4col u-pt-xl">
      <div className="container">
        <div className="row u-px-contain">
          <div className="col">
            <div className="card-group text-center columns-3 slider-mobile">

              {cards.map((card, index) => (
                <div className="card" key={index}>
                  <div className="card__image">
                    <img className="main-img lazy" data-src={card.image} src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" alt={card.title} width="544" height="380" loading="lazy" />
                  </div>
                  <div className="card__info">
                    <div className="card__info-header text-size--xl">{card.title}</div>
                    <div className="card__info-description">{card.description}</div>
                    <div className="card__info-btn">
                      <a href={card.url} className="btn">Más información</a>
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
      </div>
      <div className="mask-color" style={{ backgroundColor: "#0068B9" }}></div>
    </section>
  )
}
