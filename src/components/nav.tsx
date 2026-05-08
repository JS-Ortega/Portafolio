import '../../style.css'

import { FiCamera } from "react-icons/fi";
import { AiOutlineCode } from "react-icons/ai";

import { Colors } from "../assets/colors";
import { Style } from "../assets/styles";
import {Strings} from "../assets/strings"

export const Nav = () =>{
    return(     
        <nav style={{backgroundColor:Colors.TERTIARY, padding: 5, borderBottom: '0.5px solid white'}}>
            <div style={{...Style.container, alignItems: 'center', marginInline: 30}}>
                <div style={{color: Colors.PRIMARY,}}>
                    {Strings.DEVELOPER.toUpperCase()}
                </div>
                <div style={{ ...Style.container, gap: 60}}>
                    <a className="link">
                        {Strings.HOME}
                    </a>
                    <a className="link">
                        {Strings.EXPERIENCE} 
                    </a>
                    <a className="link">
                        {Strings.HARDWARE}
                    </a>
                    <a className="link">
                        {Strings.PHOTOGRAPHY}
                    </a>
                </div>
                <div style={{display: 'flex', gap: 15}}>
                    <div style={{...Style.container, alignItems: 'center', gap: 15}}>
                        <a style={Style.iconStyle}>
                            <FiCamera />
                        </a>
                        <a style={Style.iconStyle}>
                            <AiOutlineCode />
                        </a>
                    </div>
                    <button 
                        style={{
                            backgroundColor: Colors.PRIMARY,
                            paddingInline: 20,
                            paddingBlock:10,
                            borderRadius: 1
                        }}>
                        {Strings.CONTACT}
                    </button>
                </div>
            </div>
        </nav>
    )
};
