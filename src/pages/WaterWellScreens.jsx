import React from 'react'

const WaterWellScreens = () => {

    const water = [
        {
            id : 1,
            title : `water well screens`,
            subTitle : `water well screens`,
            photo:`/images/Water-Well-Screen-1.png`
        },
        {
            id : 2,
            title : `GRAVEL PACK Screens (GP)`,
            subTitle : `water well screens`,
            photo:`/images/Water-Well-Screen-1.png`

        },
        {
            id : 3,
            title : `Intake screens (Passive water Intake)`,
            subTitle : `water well screens`,
            photo:`/images/Water-Well-Screen-1.png`

        },
        {
            id : 4,
            title : `Pre-Packed Well Screen`,
            subTitle : `water well screens`,
            photo:`/images/Water-Well-Screen-1.png`

        },
        {
            id : 5,
            title : `Pipe Based Sand Control Screen`,
            subTitle : `water well screens`,
            photo:`/images/Water-Well-Screen-1.png`

        },
        {
            id : 6,
            title : `Water Well Drive Point`,
            subTitle : `water well screens`,
            photo:`/images/Water-Well-Screen-1.png`

        }
    ]

  return (
    <>
        <div className="water-well-screen-wrapper ind-cards">
            {
                water.map((item)=>
                <div className="water-card ind-card">
                  <img src={item.photo} alt="water-icon" />
                  <p>{item.subTitle}</p>
                  <h3>{item.title}</h3>
                </div>
                )
            }
        </div>
    </>
  )
}

export default WaterWellScreens