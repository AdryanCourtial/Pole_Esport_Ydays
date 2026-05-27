import ButtonNavbar from './ButtonNavbar/ButtonNavbar'
import { arrayContent } from './Navbar.type'
import { motion } from 'motion/react';
import "./Navbar.css"
import { useAuth } from '../../../hooks/useAuth';
import { useEffect } from 'react';

const Navbar: React.FC = () => {

    const { auth } = useAuth()

    const menuVariants = {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.2,
          },
        },
      };
    
    
    return (
        <div className='navbar bg-[#262626] h-auto w-screen'
        onClick={(e) => e.stopPropagation()}
        
        >
            <motion.div className='w-full'
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            >
                {
                    arrayContent.map((value, index) => (
                        <ButtonNavbar
                        index={0.01}
                        key={index}
                        
                        redirection={value.redirection}
                        variantStyle={value.variants}
                        >
                            {value.content}
                        </ButtonNavbar>
                    ))
                    
                }
                {
                    !auth ? (
                        <ButtonNavbar
                        index={0.01}
                        redirection={"/login"}
                        variantStyle={"primary"}
                        >
                            {"Connexion"}
                        </ButtonNavbar>
                    ) : 
                    
                    <ButtonNavbar
                    index={0.01}
                    redirection={"/profil"}
                    variantStyle={"primary"}
                    >
                        {"Votre Compte"}
                    </ButtonNavbar>
                }
            </motion.div>
        </div>
    )
}

export default Navbar