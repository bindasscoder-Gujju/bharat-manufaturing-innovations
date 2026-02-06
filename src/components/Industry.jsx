import React from 'react'

const Industry = () => {

  const industryData = [
    {
      title: "Water Well & Wastewater Treatment",
      desc: "Filter underdrains, intake screens, and water well screens for municipal and industrial filtration and media retention applications.",
      img: "/images/water.png"
    },
    {
      title: "Food & Beverage",
      desc: "Sanitary screens, centrifuge baskets, and hygienic separation components for processing applications.",
      img: "/images/water.png"
    },
    {
      title: "Pharmaceutical",
      desc: "Strainers, vessel components, and process protection screens for critical applications.",
      img: "/images/water.png"
    },
    {
      title: "Sugar Industry",
      desc: "Strainers, vessel components, and process protection screens for critical applications.",
      img: "/images/water.png"
    },
    {
      title: "Mining & Mineral Processing",
      desc: "Heavy-duty screens, sieve bends, and dewatering solutions for classification and material handling.",
      img: "/images/water.png"
    },
    {
      title: "Oil & Gas",
      desc: "Support grids, vessel internals, and media retention screens for processing and separation operations.",
      img: "/images/water.png"
    }
  ]

  return (
    <>
      <div className="industry">
        <div className="container">
          <div className="ind-top">
            <div className="ind-left">
              <span>Industry</span>
              <h2>Expert Solutions Across Critical Industries</h2>
              <p>
                SIMO WIROTEK delivers specialized wedge wire solutions to meet the unique challenges of diverse industries:
              </p>
            </div>
            <div className="ind-right">
              <button className="btn">Discover Industry Applications</button>
            </div>
          </div>

          <div className="ind-bottom">
            <div className="ind-cards">
              {industryData.map((item, index) => (
                <div className="ind-card" key={index}>
                  <img src={item.img} alt="water-icon" />
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Industry
