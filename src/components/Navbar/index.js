import React, { useState, useEffect } from 'react'
import { Nav, NavLink, NavbarContainer, Span, NavLogo, NavItems, GitHubButton, ButtonContainer, MobileIcon, MobileMenu, MobileNavLogo, MobileLink } from './NavbarStyledComponent'
import { DiCssdeck } from 'react-icons/di';
import { FaBars } from 'react-icons/fa';
import { Bio } from '../../data/constants';
import { Close, CloseRounded } from '@mui/icons-material';
import { useTheme } from 'styled-components';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Nav style={{
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      backgroundColor: scrolled ? 'rgba(23, 23, 23, 0.8)' : 'transparent',
      boxShadow: scrolled ? '0 4px 30px rgba(0, 0, 0, 0.1)' : 'none',
      transition: 'all 0.3s ease'
    }}>
      <NavbarContainer>
        <NavLogo to='/'>
          <motion.a
            style={{ display: "flex", alignItems: "center", color: "white", marginBottom: '20;', cursor: 'pointer' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <DiCssdeck size="3rem" />
            </motion.div>
            <Span>Portfolio</Span>
          </motion.a>
        </NavLogo>
        <MobileIcon>
          <FaBars onClick={() => {
            setIsOpen(!isOpen)
          }} />
        </MobileIcon>
        <NavItems>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <NavLink href="#about">About</NavLink>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <NavLink href='#skills'>Skills</NavLink>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <NavLink href='#projects'>Projects</NavLink>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <NavLink href='#education'>Education</NavLink>
          </motion.div>
        </NavItems>
        <ButtonContainer>
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <GitHubButton href={Bio.github} target="_blank">Github Profile</GitHubButton>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <GitHubButton href="#contact" style={{ marginLeft: '10px' }}>Contact</GitHubButton>
          </motion.div>
        </ButtonContainer>
        {
          isOpen &&
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <MobileMenu isOpen={isOpen}>
              <MobileLink href="#about" onClick={() => {
                setIsOpen(!isOpen)
              }}>About</MobileLink>
              <MobileLink href='#skills' onClick={() => {
                setIsOpen(!isOpen)
              }}>Skills</MobileLink>
              <MobileLink href='#projects' onClick={() => {
                setIsOpen(!isOpen)
              }}>Projects</MobileLink>
              <MobileLink href='#education' onClick={() => {
                setIsOpen(!isOpen)
              }}>Education</MobileLink>
              <GitHubButton style={{ padding: '10px 16px', background: `${theme.primary}`, color: 'white', width: 'max-content' }} href={Bio.github} target="_blank">Github Profile</GitHubButton>
              <GitHubButton style={{ padding: '10px 16px', background: `${theme.primary}`, color: 'white', width: 'max-content', marginTop: '8px' }} href="#contact" onClick={() => {
                setIsOpen(!isOpen)
              }}>Contact</GitHubButton>
            </MobileMenu>
          </motion.div>
        }
      </NavbarContainer>
    </Nav>
  )
}

export default Navbar