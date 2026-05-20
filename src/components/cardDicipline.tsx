import React from 'react'
import { VscCode } from "react-icons/vsc";
import { Colors } from '../assets/colors';

export interface DataCardDicipline {
    title: string;
    subtitle: string;
    image?: string;
    icon: string;
    diciplines: string[]
}

export const CardDicipline = (Props: DataCardDicipline) => {
    const {title, subtitle, icon, diciplines} = Props
    
  return (
    <div style={{display: 'inline-flex',}} >
       <div style={{backgroundColor: 'black', color: 'white', padding: 25}}>
         <div>
            {icon}
        </div>
        <div>
            <div style={{marginBottom: 10}}>
                <h1>{title}</h1>
                <p>{subtitle}</p>
            </div>
            <div style={{display: 'flex', gap: 8}}>
                {/* <div style={{backgroundColor: '#1F1F23', paddingBlock: 1, paddingInline: 8, borderRadius: 50, fontWeight: 'bold', fontSize: 8, color: Colors.PRIMARY, border:'1px solid #0AA6B9'}}> React </div>
                <div style={{backgroundColor: '#1F1F23', paddingBlock: 1, paddingInline: 8, borderRadius: 50, fontWeight: 'bold', fontSize: 8, color: Colors.PRIMARY, border:'1px solid #0AA6B9'}}> Talwind </div>
                <div style={{backgroundColor: '#1F1F23', paddingBlock: 1, paddingInline: 8, borderRadius: 50, fontWeight: 'bold', fontSize: 8, color: Colors.PRIMARY, border:'1px solid #0AA6B9'}}> Next.JS </div> */}
                {diciplines}
            </div>
        </div>
       </div>
    </div>
  )
}

const style = {
    containes: {
        display:'flex',
        justifyContent: 'center'
    },
    iconStyle: {
        color: "#bfc7d5",
        fontSize: "20px",
        transition: "0.3s",
        cursor: "pointer",
    },
}
