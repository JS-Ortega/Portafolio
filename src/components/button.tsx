import React from 'react'
import { Colors } from '../assets/colors';

interface ButtonProps {
    label: string;
    isOutline ? : boolean;
    color: string;
    onClick: () => void;
}

export const Button = (Props: ButtonProps):React.JSX.Element => {
const {label,color,isOutline,onClick} = Props;
  return (
    <button
        onClick={onClick}
        style={isOutline ?
            {...style.btnStyle, backgroundColor: Colors.PRIMARY, color: 'black'}
            :
            {...style.btnStyleOutline, backgroundColor: 'transparent',  color: 'white'}}>
        {label}
    </button>
  )
}

const style = {
    btnStyle: {
        padding:10,
        border: '1px solid #FF0000',
        color: 'white'
    },
     btnStyleOutline: {
        padding:10,
        border: '1px solid #FF0000',
        color: 'white'
    }
}