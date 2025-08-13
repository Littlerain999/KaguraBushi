import React from 'react'
import { Images } from '../assets/Asset'

const { HeroSection1 } = Images

const HeroSectionData = [{
    img: HeroSection1,
    content: {
        opinion: "Best Furniture For Your Castle....",
        title: "New Furniture Collection Trends in 2020",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Magna in est adipiscing in phasellus non in justo."
    },
    btns: [{ content: "Shop Now" }]
}]

function HeroSection() {
  return (
    <>
        <div id="HOLDER">
            {HeroSectionData.map((item, index) => {

                return (
                    <div id="BANNER" key={index}>
                        <img src={item.img} alt="image" />
                        <div id="CONTENT">
                            <h3>{item.content.opinion}</h3>
                            <h1>{item.content.title}</h1>
                            <p>{item.content.description}</p>
                        </div>
                        <div id="BTNS">
                            {item.btns.map(
                                function (item, index) {
                                    return <button key={index}>{item.content}</button>
                                }
                            )}
                        </div>
                    </div>
                )
                
            })}
        </div>
    </>
  )
}

export default HeroSection