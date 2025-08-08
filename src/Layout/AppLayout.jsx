import React from 'react'
import {
    MenuBar,
    Navbar,
    BottomSection,
    Footer,
    PrimeCard,
    Sidebar
} from '../../src/components/componentsExport'
import Hero from '../pages/Hero'
import { useModal } from '../context/ModalContext'

function AppLayout() {
    const { isSidebarOpen, closeSidebar } = useModal()

    return (
        <>
          
            {/* Main App Layout */}
            <div>
                <header>
                    <div className="sticky top-0 left-0 right-0 z-30">
                        <Navbar />
                    </div>
                    <MenuBar />
                </header>

                <main>
                    <Hero />
                    <div className="bg-white pt-8 pb-5">
                        <BottomSection />
                    </div>
                </main>

                <footer>
                    <Footer />
                </footer>
            </div>
        </>
    )
}



export default AppLayout;