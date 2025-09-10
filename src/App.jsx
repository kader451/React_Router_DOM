import { BrowserRouter, Route, Routes, Link } from "react-router-dom";

function HomePage() {
    return <h1 className="bienvenue">Je vous souhaite la bienvenue sur mon site pour tester le React Router Dom </h1>;
}



function About() {
    return (
    <div className="about">
    <h1 >About Page</h1>
    <p>React Router est une bibliothèque essentielle pour transformer
       une application React en une véritable application web avec plusieurs
        pages. Elle permet de gérer la navigation sans rechargement complet de 
        la page, ce qui rend l’expérience utilisateur plus fluide et rapide. Grâce à elle,
         chaque vue de l’application est associée à une URL spécifique, ce qui facilite le 
         partage de liens, le référencement et la gestion des favoris. Elle offre également 
         une meilleure organisation du code en séparant l’application en différentes pages ou 
         composants, et propose des fonctionnalités avancées comme les redirections, les routes
          imbriquées, le lazy loading ou encore la gestion d’erreurs (comme une page 404). En résumé, React
           Router rend possible une navigation moderne et performante dans une Single Page Application (SPA).
           </p>
           </div>
)}

function Service(){
  return (
    <div className="service">
    <h2>Navigation fluide entre les pages</h2>
    <p>Grâce à React Router, ton site permet de passer d’une page à l’autre (Accueil, Contact, About, etc.) sans rechargement complet, ce qui rend la navigation plus rapide et agréable.</p>
    <h2>Gestion d’URL dynamiques</h2>
    <p>React Router peut afficher des contenus différents selon l’URL (par exemple /user/1 pour l’utilisateur 1, /user/2 pour l’utilisateur 2). Ça donne l’impression d’un vrai site multi-pages.</p>
    <h2>Pages d’erreurs personnalisées (404)</h2>
    <p>Ton site peut détecter si un utilisateur tape une mauvaise adresse et afficher une page 404 – Not Found sympa, au lieu de laisser une page blanche.</p>
    </div>
  )
}

function Contact() {
    return (
    <form className="formulaire">
    <h1>Contact Page</h1>
    <label>Nom:</label>
    <input type="text" placeholder="Entrez votre nom" />

    <label>Email:</label>
    <input type="text" placeholder="Entrez votre email"/>

    <label> Adresse:</label>
    <input type="text" placeholder="Entrez votre adresse"/>

    <button type="submit">Envoyer</button>
</form>
    )
}

function Footer(){
  return(
    <p className="footer">Ceci est mon footer</p>
  )
}

function NavBar() {
    return (
        <nav >
            <ul className="navbarre">
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/about">About</Link>
                </li>
                <li>
                    <Link to="/service">Service</Link>
                </li>
                  <li>
                    <Link to="/contact">Contact</Link>
                </li>
            </ul>
        </nav>
    );
}

export default function App() {
    return (
        <>
            <BrowserRouter>
                <NavBar />
                <Routes>
                    <Route path={`/`} element={<HomePage />} />
                    <Route path={`/about`} element={<About />} />
                     <Route path={`/service`} element={<Service />} />
                    <Route path={`/contact`} element={<Contact/>} />
                </Routes>
                <Footer /> 
            </BrowserRouter>
        </>
    );
}