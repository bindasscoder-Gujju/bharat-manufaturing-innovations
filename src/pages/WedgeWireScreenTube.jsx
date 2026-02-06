import React from 'react'
import Header from '../components/Header'
import ProductHero from '../components/ProductHero'
import SpecificationsTable from '../components/SpecificationsTable'
import Hero3DSection from '../components/Hero3DSection'
import CircularSlider from '../components/CircularSlider'
import PinSection from '../components/PinSection'
// import Hero3DReusable from '../components/Hero3DReusable'
// import Hero3DReusable from '../components/Hero3DReusable'


const WedgeWireScreenTube = () => {
  return (
    <>
        <Header/>
        {/* <ProductHero
            title="Plain Wedge Wire Screen Tube – One-Stop Shop for the Best Ordering Solution"
            disc1="Wedge wire screen tubes are commonly used as screening components in a variety of industries to provide screening and filtration of solids or liquids. Wedge wire screen tubes are constructed of V-shaped wires and support rods. These screen tubes are used in a variety of applications including water treatment, oil and gas industry, food and beverage production, mining, and environmental protection."
            disc2="Our dedicated engineering team offers a comprehensive customization service for wedge wire screen tubes, supporting customized tube diameters, slot spacing, and ports to suit different applications. Our products are manufactured to industry standards and your screen tube needs will be met."
            btnText="Inquiry Now"
            bgImage="/images/wedge-wire-screen-tube-top.webp"
        /> */}
        {/* <Hero3DSection/> */}
        {/* <Hero3DReusable modelPath="/models/water.glb" /> */}
            <Hero3DSection
            modelPath="/models/water.glb"
            leftTitle="Wedge Wire Screen"
            rightTitle="Precision Engineering"
            />

        <div className="prdinfo-wrapper">
            <div className="container">
                <div className="prd-info">
                    <h3>Technical Information</h3>

                    <ul className='prdinfo-list'>
                        <li><strong>Materials: </strong> SS 304, SS 304L, SS 316, SS 316L, SS 321, Duplex, Hastelloy, etc.</li>
                        <li><strong>Tube Length: </strong> up to 6 m</li>
                        <li><strong>Tube Diameter：</strong> 89 - 1200 mm</li>
                        <li><strong>Profile Wire (Width × Height): </strong> 2.3 mm × 2.7 mm, 2.3 mm × 3.6 mm, 3.0 mm × 4.7 mm, 3.7 mm × 5.6 mm, 3.3 mm × 6.3 mm</li>
                        <li><strong>Support Rod：</strong>
                            <ul style={{paddingLeft:'25px'}}>
                                <li><strong>Triangle Wire (Width × Height): </strong> </li>
                                <li><strong>Round (mm):</strong> φ2.5 - φ5 mm</li>
                            </ul>
                        </li>
                        <li><strong>Slot Size:</strong> 0.1 - 3.0 mm</li>
                    </ul>
                    
                    <div>
                    <SpecificationsTable/>
                    </div>

                    <div>    
                        <CircularSlider
                            images={[
                                { url: "/images/choose.jpg" },
                                { url: "/images/gsapbg.jpg" },
                                { url: "/images/All-Products.png" }
                            ]}
                        />
                    </div>
                </div>   
            </div>
        </div>

        

    </>
  )
}

export default WedgeWireScreenTube