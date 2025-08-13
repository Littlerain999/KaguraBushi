import React from 'react'

import { Icons, Images } from "../../../assets/Asset"
import { Link } from 'react-router'

const { LuSearch } = Icons
const { Logo } = Images

const HeaderBottomData = {
  img: Logo,
  nav: [
    {
      name: "Home",
      path: "/"
    },
    {
      name: "Blog",
      path: "blog"
    },
    {
      name: "Shop",
      path: "shop"
    },
    {
      name: "Contact",
      path: "contact"
    },
  ],
  searchBar: {
    Icon: <LuSearch />
  }
}

function HeaderBottom() {
  return (
    <>
      <img src={HeaderBottomData.img} alt="logo" />
      <nav id="NAVIGATION">
        {HeaderBottomData.nav.map((item, index) => {
          return <Link to={item.path}><li key={index}>{item.name}</li></Link>
        })}
      </nav>
      <div id="SEARCHBAR">
        <input type="text" placeholder='Search' />
        <button>{HeaderBottomData.searchBar.Icon}</button>
      </div>
    </>
  )
}

export default HeaderBottom