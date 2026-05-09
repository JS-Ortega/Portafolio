import { Colors } from '../assets/colors';
import { Strings } from '../assets/strings';
import { Link } from "react-router-dom";
 import '../../style.css'
export const Footer = () => {
  return (
    <footer style={styles.footer}>
        <div >
            <div style={{color: 'white'}}>{Strings.DEVELOPER}</div>
            <div style={{color: 'white'}}>© 2026 Portafolio tecnico y creativo. Todos los derechos recervados.</div>
        </div>
        <div style={{...styles.container, gap: 50, alignItems: 'center'}}>
            <Link className='link' to={''}>
                {Strings.GITHUB}
            </Link>
            <Link className='link' to={''}>
                {Strings.LINKEDIN}
            </Link>
            <Link className='link' to={''}>
                {Strings.INSTAGRAM}
            </Link>
            <Link className='link' to={''}>
                {Strings.CONTACT}
            </Link>
        </div>
    </footer>
  )
}

const styles = {
     footer: {
        display: 'flex',
        justifyContent: 'space-between',
        paddingInline: 40,
        paddingBlock: 30,
        backgroundColor:Colors.TERTIARY,
        borderTop: '0.5px solid white'
    },
    container: {
        display: 'flex',
        justifyContent: 'space-between',
    },
};
