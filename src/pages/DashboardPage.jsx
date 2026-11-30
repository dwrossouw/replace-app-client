import { useState } from "react";
import MyListings from "../components/MyListings";
import MyRequests from "../components/MyRequests";

function DashboardPage (){

    const [activeTab, setActiveTab] = useState("listings");

    return(
        <div>
            <h1>Dashboard Page</h1>
            <button onClick={()=>setActiveTab("listings")}>My Listings</button>
            <button onClick={()=>setActiveTab("requests")}>My Requests</button>
            {activeTab === "listings" ? <MyListings /> : <MyRequests />}
        </div>
    );
}

export default DashboardPage;