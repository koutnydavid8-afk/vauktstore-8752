import { Route, Switch } from "wouter";
import { Provider } from "./components/provider";
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";
import Index from "./pages/index";
import Courses from "./pages/courses";
import Mentoring from "./pages/mentoring";
import Portfolio from "./pages/portfolio";
import Contact from "./pages/contact";

function App() {
	return (
		<Provider>
			<div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
				<Header />
				<main className="flex-1">
					<Switch>
						<Route path="/" component={Index} />
						<Route path="/courses" component={Courses} />
						<Route path="/mentoring" component={Mentoring} />
						<Route path="/portfolio" component={Portfolio} />
						<Route path="/contact" component={Contact} />
					</Switch>
				</main>
				<Footer />
			</div>
		</Provider>
	);
}

export default App;
