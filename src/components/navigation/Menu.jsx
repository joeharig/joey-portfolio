import React from 'react';

import './menu.scss';

const Menu = props => {
    return (
        <button
            id="menu"
            type="button"
            onClick={ props.navHandler }
            className={ props.isNavOpen ? "open" : "" }
            aria-label="Menu"
            aria-expanded={ props.isNavOpen }
        >
            <div className={ `menu-line ${props.menuColor}` } ></div>
            <div className={ `menu-line ${props.menuColor}` }  ></div>
            <div className={ `menu-line ${props.menuColor}` }  ></div>
        </button>
    );
};

export default Menu;
