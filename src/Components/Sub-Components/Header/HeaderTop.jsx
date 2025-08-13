import React from 'react'

import { Icons } from "../../../assets/Asset"

const { CiMail, LuPhoneCall, IoPerson, FaRegHeart, FiShoppingCart } = Icons

const HeaderTopData = {
  Contact: {
    mail: {
      Icon: <CiMail />,
      content: "mhhasanul@gmail.com"
    },
    phone: {
      Icon: <LuPhoneCall />,
      content: "(12345)67890"
    }
  },
  Other: [
    ["English"],
    ["USD"],
    {
      Icon: <IoPerson />,
      content: "Login"
    },
    {
      Icon: <FaRegHeart />,
      content: "Wishlist"
    },
    {
      Icon: <FiShoppingCart />,
      content: ""
    },
  ]
}

function HeaderTop() {
  return (
    <>
      <div id="CONTACTS"
        className='
          flex
          gap-3
        '
      >
        <div id="mail" className='flex items-center gap-3'>
          {HeaderTopData.Contact.mail.Icon}
          {HeaderTopData.Contact.mail.content}
        </div>
        <div id="phone">
          {HeaderTopData.Contact.phone.Icon}
          {HeaderTopData.Contact.phone.content}         
        </div>
      </div>
      <div id="OTHERS">
        {HeaderTopData.Other.map((item, index) => {
          return (
            Array.isArray(item) ? (
              <>
                <select key={index}>
                  {item.map((item, index) => {
                    return <option value={item} key={index}>{item}</option>
                  })}
                </select>
              </>
            ) : (
              <>
                <button key={index}>{item.Icon}{item.content}</button>
              </>
            )
          )
        })}
      </div>
    </>
  )
}

export default HeaderTop