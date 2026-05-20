import { Link } from "react-router-dom";

import { FiCamera } from "react-icons/fi";
import { AiOutlineCode } from "react-icons/ai";

import { Colors } from "../assets/colors";
import {Strings} from "../assets/strings"

import '../../style.css'
import { Button } from "./button";

export const Nav = () =>{
    return(     
        <nav style={styles.nav}>
            <div style={{...styles.container, alignItems: 'center', marginInline: 30}}>
                <div style={{color: Colors.PRIMARY,}}>
                    {Strings.DEVELOPER.toUpperCase()}
                </div>
                <div style={{ ...styles.container, gap: 60}}>
                    <Link className="link" to={'/'}>
                        {Strings.HOME}
                    </Link>
                    <Link className="link" to={'/experiencia'}>
                        {Strings.EXPERIENCE} 
                    </Link>
                    <Link className="link" to={'/hardware'}>
                        {Strings.HARDWARE}
                    </Link>
                    <Link className="link" to={'/fotografia'}>
                        {Strings.PHOTOGRAPHY}
                    </Link>
                </div>
                <div style={{...styles.container, gap: 15}}>
                    <div style={{...styles.container, alignItems: 'center', gap: 15}}>
                        <a style={styles.iconStyle}>
                            <FiCamera />
                        </a>
                        <a style={styles.iconStyle}>
                            <AiOutlineCode />
                        </a>
                    </div>
                    <Button
                        label={Strings.CONTACT}   
                        color={Colors.SECONDARY}    
                        onClick={() => console.log('Hola mundo')}       
                        isOutline= {false}  
                    />
                </div>
            </div>
        </nav>
    )
};

const styles = {
    nav: {
        backgroundColor:Colors.TERTIARY,
        padding: 5,
        borderBottom: '0.5px solid white'
    },
    container: {
        display: 'flex',
        justifyContent: 'space-between',
    },
    iconStyle: {
        color: "#bfc7d5",
        fontSize: "20px",
        transition: "0.3s",
        cursor: "pointer",
    },
    button: {
        backgroundColor: Colors.PRIMARY,
        paddingInline: 20,
        paddingBlock:10,
        borderRadius: 1
    }
};
