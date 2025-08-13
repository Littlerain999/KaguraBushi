import React from 'react'
import HeaderTop from './Sub-Components/Header/HeaderTop'
import HeaderBottom from './Sub-Components/Header/HeaderBottom'

function Header() {
    return (
        <>
            <div id="HEADER">
                <div
                    id="HEADER_TOP"
                    className='bg-purple-500'
                >
                    <div
                        id="FIXER"
                        className='w-[80%] m-auto max-w-[1000px]'
                    >
                        <HeaderTop />
                    </div>
                </div>
                <div
                    id="HEADER_BOTTOM"
                    className='bg-white'
                >
                    <div
                        id="FIXER"
                        className='w-[80%] m-auto max-w-[1000px]'
                    >
                        <HeaderBottom />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header