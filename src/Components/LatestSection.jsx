import React from 'react'
import { Icons, Images } from '../assets/Asset'

const {
  LatestChairs_1,
  LatestChairs_2,
  LatestChairs_3,
  LatestChairs_4,
  LatestChairs_5,
  LatestChairs_6
} = Images

const { FiShoppingCart, FaRegHeart, HiMiniMagnifyingGlassPlus } = Icons

const LatestSectionData = {
  title: "Leatest Products",
  links: ["New Arrival", "Best Seller", "Featured", "Special Offer"],
  items: [
    {
      img: LatestChairs_1,
      btns: [ <FiShoppingCart/>, <FaRegHeart/>, <HiMiniMagnifyingGlassPlus/> ],
      name: "Comfort Handy Craft",
      price: {
        orginal: "65.00",
        discount: "42.00"
      }
    },
    {
      img: LatestChairs_2,
      btns: [ <FiShoppingCart/>, <FaRegHeart/>, <HiMiniMagnifyingGlassPlus/> ],
      name: "Comfort Handy Craft",
      price: {
        orginal: "65.00",
        discount: "42.00"
      }
    },
    {
      img: LatestChairs_3,
      btns: [ <FiShoppingCart/>, <FaRegHeart/>, <HiMiniMagnifyingGlassPlus/> ],
      name: "Comfort Handy Craft",
      price: {
        orginal: "65.00",
        discount: "42.00"
      }
    },
    {
      img: LatestChairs_4,
      btns: [ <FiShoppingCart/>, <FaRegHeart/>, <HiMiniMagnifyingGlassPlus/> ],
      name: "Comfort Handy Craft",
      price: {
        orginal: "65.00",
        discount: "42.00"
      }
    },
    {
      img: LatestChairs_5,
      btns: [ <FiShoppingCart/>, <FaRegHeart/>, <HiMiniMagnifyingGlassPlus/> ],
      name: "Comfort Handy Craft",
      price: {
        orginal: "65.00",
        discount: "42.00"
      }
    },
    {
      img: LatestChairs_6,
      btns: [ <FiShoppingCart/>, <FaRegHeart/>, <HiMiniMagnifyingGlassPlus/> ],
      name: "Comfort Handy Craft",
      price: {
        orginal: "65.00",
        discount: "42.00"
      }
    },
  ]
}

function LatestSection() {
  return (
    <>
      <div id="LT00123">
        <h1>{LatestSectionData.title}</h1>
        <ul>
          {LatestSectionData.links.map((item, index) => {
            return <li key={index}>{item}</li>
          })}
        </ul>
        <div id="LIST">
          {LatestSectionData.items.map((item, index) => {
            return (
              <>
                <div id="LTLISTITEM">

                  <div id="HOLDER">
                    <div id="SALES">SALE</div>
                    <img src={item.img} alt="image" />
                    <div id="BTNS">
                      {item.btns.map((item, index) => {
                        return <button key={index}>{item}</button>
                      })}
                    </div>
                  </div>

                  <div id="CONTENT">
                    <p>{item.name}</p>
                    <p>
                      ${item.price.discount}
                      <span>
                        ${item.price.orginal}
                      </span>
                    </p>
                  </div>
                </div>
              </>
            )
          })}
        </div>
      </div>
    </>
  )
}

export default LatestSection