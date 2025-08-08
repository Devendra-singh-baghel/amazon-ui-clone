import { createContext, useContext, useState } from 'react';

const ModalContext = createContext();

export const ModalContextProvider = ({ children }) => {

    // Upload Notes Modal
    const [isPrimeCardOpen, setIsPrimeCardOpen] = useState(false);
    const openPrimeCard = () => setIsPrimeCardOpen(true);
    const closePrimeCard = () => setIsPrimeCardOpen(false);
    const togglePrimeCard = () => setIsPrimeCardOpen(prev => !prev);

    //Login Modal
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const openLoginModal = () => setIsLoginModalOpen(true);
    const closeLoginModal = () => setIsLoginModalOpen(false);
    const toggleLoginModal = () => setIsLoginModalOpen(prev => !prev);

    //Signin Modal
    const [isSigninModalOpen, setIsSigninModalOpen] = useState(false);
    const openSigninModal = () => setIsSigninModalOpen(true);
    const closeSigninModal = () => setIsSigninModalOpen(false);
    const toggleSigninModal = () => setIsSigninModalOpen(prev => !prev);


    //Sidebar Modal
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const openSidebar = () => setIsSidebarOpen(true);
    // const closeSidebar = () => setIsSidebarOpen(false);
    const closeSidebar = () => {
        console.log("closeSidebar called");
        setIsSidebarOpen(false);
    };
    const toggleSidebar = () => setIsSidebarOpen(prev => !prev);


    return (
        <ModalContext.Provider
            value={{
                // Upload
                isPrimeCardOpen,
                openPrimeCard,
                closePrimeCard,
                togglePrimeCard,

                // Login
                isLoginModalOpen,
                openLoginModal,
                closeLoginModal,
                toggleLoginModal,

                // Signin
                isSigninModalOpen,
                openSigninModal,
                closeSigninModal,
                toggleSigninModal,

                // Sidebar
                isSidebarOpen,
                openSidebar,
                closeSidebar,
                toggleSidebar,
            }}
        >
            
            {children}
        </ModalContext.Provider>
    );
};

export const useModal = () => useContext(ModalContext);
