import React from 'react'
import { Outlet } from 'react-router'
import Navbar from './Navbar'
import Protected from './Protected'

const Layout = () => {
    return (
        <Protected>
            <Navbar />
            <Outlet />
        </Protected>
    )
}

export default Layout
