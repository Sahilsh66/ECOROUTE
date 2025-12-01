import { useLocation } from 'react-router-dom';
import { useState, useCallback } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import MapView from "../components/MapView";
import RouteDetails from "../components/RouteDetails";

export default function Map() {
    const location = useLocation();
    const formData = location.state?.formData;
    const [selectedRoute, setSelectedRoute] = useState(null);
    const [allRoutes, setAllRoutes] = useState([]);

    // Memoize the callback to prevent infinite re-renders
    const handleRoutesLoaded = useCallback((routes, selected) => {
        setAllRoutes(routes);
        setSelectedRoute(selected);
    }, []);

    // If no form data, redirect back to home
    if (!formData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">No route data found</h2>
                    <p className="text-gray-600 mb-4">Please submit a route from the home page.</p>
                    <a 
                        href="/" 
                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                        Go Back Home
                    </a>
                </div>
            </div>
        );
    }

    return (
        <>
            <Header />
            <main className="max-w-7xl mx-auto mt-10 p-4">
                <div className="mb-6">
                    <h2 className="text-3xl font-bold mb-2">Your Eco-Friendly Route</h2>
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-gray-600">From:</p>
                                <p className="font-semibold">{formData.start}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">To:</p>
                                <p className="font-semibold">{formData.end}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Mode:</p>
                                <p className="font-semibold">{formData.mode}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Preference:</p>
                                <p className="font-semibold">{formData.smartOptions}</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Map Section - Takes 2/3 of the width */}
                    <div className="lg:col-span-2">
                        <MapView 
                            origin={formData.start} 
                            destination={formData.end}
                            Travelmode={formData.mode}
                            preference={formData.smartOptions}
                            onRoutesLoaded={handleRoutesLoaded}
                        />
                    </div>
                    
                    {/* Route Details Section - Takes 1/3 of the width */}
                    <div className="lg:col-span-1">
                        <RouteDetails 
                            selectedRoute={selectedRoute}
                            allRoutes={allRoutes}
                        />
                    </div>
                </div>
               
            </main>
            <Footer />
        </>
    );
} 