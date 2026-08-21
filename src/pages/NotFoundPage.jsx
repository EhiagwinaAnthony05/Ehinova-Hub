import { Link } from 'react-router-dom';
import './NotFoundPage.css'

export default function NotFoundPage (){
    return(
        <main className="route-page route-page-dark not-found-page">
      <div className="container not-found-copy">
        <span className="eyebrow light"><i /> 404</span>
        <h1>This route does not exist.</h1>
        <p>Return to Ehinova Hub and continue exploring the template collection.</p>
        <Link className="button button-primary" to="/">Return home</Link>
      </div>
    </main>
    )
}