import React from "react";
import Card from "./Card";
import Navbar from "./Navbar";
import Jumbo from "./Jumbo";
import Footer from "./Footer";

//create your first component
const Home = () => {
	return (
		<React.Fragment>
			<div className="">
				<Navbar/>
				<div className="container pb-4">
					<Jumbo/>
					<div className="d-flex justify-content-between">
						<Card/>
						<Card/>
						<Card/>
						<Card/>
					</div>
				</div>
				<Footer/>
			</div>
		</React.Fragment>
	);
};

export default Home;