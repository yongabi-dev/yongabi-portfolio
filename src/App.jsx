import { Routes, Route } from 'react-router';
import Header from './components/Header';
import Home from './components/Home';
import CaseStudy from './components/CaseStudy';
import NotFound from './components/NotFound';
import ScrollManager from './components/ScrollManager';
import Footer from './components/Footer';
import './App.css';

function App() {
	return (
		<>
			<ScrollManager />
			<Header />
			<main>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/projects/:slug" element={<CaseStudy />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</main>
			<Footer />
		</>
	);
}

export default App;
