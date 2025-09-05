import Title from '../Title';
import { tour } from '../data';

const Tours = () => {
return (<section className="section" id="tours">
<Title title="featured" subTitle="tours"/>

<div className="section-center featured-center">
  { tour.map((tourdetails) => {
        return (
          <article className="tour-card" key={tourdetails.id}>
          <div className="tour-img-container">
            <img src={tourdetails.image} className="tour-img" alt="" />
            <p className="tour-date">{tourdetails.date}</p>
          </div>
          <div className="tour-info">
            <div className="tour-title">
              <h4>{tourdetails.title}</h4>
            </div>
            <p>
              {tourdetails.text}
            </p>
            <div className="tour-footer">
              <p>
                <span><i className={tourdetails.icon}></i></span> {tourdetails.country}
              </p>
              <p>{tourdetails.days} days</p>
              <p>from ${tourdetails.price}</p>
            </div>
          </div>
        </article>
        )
  }) }
</div>
</section>)
};

export default Tours;