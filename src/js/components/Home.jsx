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
					<div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
						<div className="col"><Card/></div>
						<div className="col"><Card/></div>
						<div className="col"><Card/></div>
						<div className="col"><Card/></div>
						<div className="col"><Card/></div>
						<div className="col"><Card/></div>
						<div className="col"><Card/></div>
						<div className="col"><Card/></div>
					</div>
				</div>
				<Footer/>
			</div>
		</React.Fragment>
	);
};

export default Home;