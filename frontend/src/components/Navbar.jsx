import React from 'react';
import styles from './Navbar.module.css'; // Import the CSS module

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarBrand}>
        <a href="/" className={`${styles.navbarTitle} ${styles.animatedTitle}`}>Regional Summarizer</a>
      </div>
      <ul className={styles.navbarNav}>
        <li className={styles.navItem}><a href="#" className={styles.navLink}>Home</a></li>
        <li className={styles.navItem}><a href="#" className={styles.navLink}>Aboutt</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
