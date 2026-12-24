import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Main from './components/Main';
import Nav from './components/Nav';
import data from './db.json';
function App()
{
    let menu =
    {
        "Главная": "/index",
        "Новости": "/news",
        "Магазин": "/shop",
        "О компании": "/about",
        "Контакты": "/contacts"
    }
    let db = data.people;
    return (
        <div className="App">
            <Header />
            <Nav menu={ menu } />
            <Main db={ db } />
            <Footer />
        </div>
    );
}

export default App;
