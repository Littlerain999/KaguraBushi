import React from 'react'
import { Images } from '../assets/Asset'
const { Truck, Hand, Medal, Phone } = Images

const ShopexData = {
    title: "What Shopex Offer!",
    items: [
        {
            img: Truck,
            title: "24/7 Support",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida."
        },
        {
            img: Hand,
            title: "24/7 Support",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida."
        },
        {
            img: Medal,
            title: "24/7 Support",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida."
        },
        {
            img: Phone,
            title: "24/7 Support",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida."
        },
    ]
}

function Shopex() {
  return (
    <>
        <div id="SHOPEX">
            <h1>{ShopexData.title}</h1>
            <div id="LIST">
                {ShopexData.items.map((item, index) => {
                    return (
                        <>
                            <div id="SHPEXITM" key={index}>
                                <img src={item.img} alt="image" />
                                <p id="title">{item.title}</p>
                                <p id="description">{item.description}</p>
                            </div>
                        </>
                    )
                })}
            </div>
        </div>
    </>
  )
}

export default Shopex