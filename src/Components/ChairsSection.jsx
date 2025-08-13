import React from 'react'
import { Images, Icons } from '../assets/Asset'

const {
    ChairSection_1,
    ChairSection_2,
    ChairSection_3,
    ChairSection_4,
} = Images

const { FiShoppingCart, FaRegHeart, HiMiniMagnifyingGlassPlus } = Icons

const ChairsSectionData = [
    {
        img: ChairSection_1,
        name: "Cantilever chair",
        code: "Y523201",
        price: "42.00",
        btns: [<FiShoppingCart/>, <FaRegHeart/>, <HiMiniMagnifyingGlassPlus/>]
    },
    {
        img: ChairSection_2,
        name: "Cantilever chair",
        code: "Y523201",
        price: "42.00",
        btns: [<FiShoppingCart/>, <FaRegHeart/>, <HiMiniMagnifyingGlassPlus/>]
    },
    {
        img: ChairSection_3,
        name: "Cantilever chair",
        code: "Y523201",
        price: "42.00",
        btns: [<FiShoppingCart/>, <FaRegHeart/>, <HiMiniMagnifyingGlassPlus/>]
    },
    {
        img: ChairSection_4,
        name: "Cantilever chair",
        code: "Y523201",
        price: "42.00",
        btns: [<FiShoppingCart/>, <FaRegHeart/>, <HiMiniMagnifyingGlassPlus/>]
    },
]

function ChairsSection() {
  return (
    <div id="CH001">
        <div id="BUTTON">
            {ChairsSectionData.map((_, index) => {
                return <li id={`GH${index}`} key={index}>Gre</li>
            })}
        </div>
        {ChairsSectionData.map((item, index) => {
            return (
                <>
                    <div id="CH0ITM" key={index}>
                        <div id="HOLDER">
                            <img src={item.img} alt="image" />
                            <div id="BTNS">
                                {item.btns.map((item, index) => {
                                    return <button key={index}>{item}</button>
                                })}
                            </div>
                            <button>View Details</button>
                        </div>
                        <div id="content">
                            <p>{item.name}</p>
                            <div id="COLORS">
                                <li className="C345H" id='col-1'></li>
                                <li className="C345H" id='col-2'></li>
                                <li className="C345H" id='col-3'></li>
                            </div>
                            <p>Code - {item.code}</p>
                            <p>${item.price}</p>
                        </div>
                    </div>
                </>
            )
        })}
    </div>
  )
}

export default ChairsSection