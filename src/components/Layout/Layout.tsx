import { ReactNode } from 'react'
import Navbar from '../Navbar/Navbar'
import Stories from '../Stories/Stories'
import Search from '../Search/Search'
import SignInButton from '../SignInButton/SignInButton'
import './Layout.css'

interface LayoutProps {
  children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="layout">
      <Navbar />
      <div className="layout-content">
        <header className="layout-header">
          <Stories />
          <Search />
          <SignInButton />
        </header>
        <main className="layout-main">{children}</main>
      </div>
    </div>
  )
}

export default Layout


