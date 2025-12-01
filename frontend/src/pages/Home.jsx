import { useState } from "react";
import {useNavigate} from 'react-router-dom'
import Header from "../components/Header";
import Footer from "../components/Footer";
import RouteForm from "../components/RouteForm";
import RouteResults from "../components/RouteResults";
import Loader from "../components/Loader";

export default function Home() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState(null);
    const navigate = useNavigate();

    const handleRouteSubmit = (data) => {
        setLoading(true);
        setFormData(data);
        
        // Navigate to loading page with form data
        navigate("/loading", { state: { formData: data } });
        setTimeout(() => {
            setLoading(false);
            navigate('/map', { state: { formData: data } });
        }, 5000);
        
        console.log("Route submitted:", data);
    };

    return (
        <>
            <Header />
            <main className="max-w-3xl mx-auto mt-10 p-4">
                <h2 className="text-3xl font-bold mb-6 text-center">
                    Find the Smartest Route for Your Trip 🚗
                </h2>
                <RouteForm onSubmit={handleRouteSubmit} />
                <RouteResults routeData={null} />
                {loading && <Loader message="Optimizing your route with real-time data..." />}
            </main>
            <Footer />
        </>
    );
}
