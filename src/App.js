import './App.css';
import { Routes, Route } from "react-router-dom"
import Home from './Home';
import NavBar from './NavBar';
import About from './About'
import Articles from './Articles'
import NotFound from './NotFound';
import ArticleDetail from './ArticleDetail';

function App() {
  return (
    <div className="App">
      <h1>Bienvenue dans mon application React</h1>
      <p>Mon application est déployée avec Vercel !</p>
    </div>
  );
}

export default App;
