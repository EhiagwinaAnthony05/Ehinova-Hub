import { Link } from 'react-router-dom';
import './Brand.css';

export default function Brand ({compact = false}) {
 return (
    <Link className="brand" to="/#top" aria-label="Ehinova Hub home">
        <span className="brand-Mark" aria-hidden="true">
        <span />
        <span />
        </span>
        {!compact && (
           <a className="brand" href="#top" aria-label="Ehinova home" >
          <img src="/assets/ehinova-wordmark.png" alt="Ehinova" /><span className="brand-copy"> <small>hub</small></span>
        </a>
        )} 
    </Link>
 )
}  