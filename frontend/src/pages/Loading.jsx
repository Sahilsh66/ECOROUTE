import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Loading() {
    const navigate = useNavigate();
    const location = useLocation();
    const formData = location.state?.formData;

    useEffect(() => {
        // If no form data, redirect back to home
        if (!formData) {
            navigate('/');
            return;
        }

        // After 5 seconds, navigate to map with the form data
        const timer = setTimeout(() => {
            navigate('/map', { state: { formData: formData } });
        }, 5000);

        return () => clearTimeout(timer);
    }, [navigate, formData]);

    return (
        <>
            <Header />
            <main className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="mb-8">
                        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600 mx-auto"></div>
                    </div>
                    <h2 className="text-3xl font-bold mb-4 text-gray-800">
                        Optimizing Your Eco-Friendly Route
                    </h2>
                    <p className="text-lg text-gray-600 mb-6 max-w-md mx-auto">
                        Analyzing traffic patterns, fuel efficiency, and environmental impact...
                    </p>
                    <div className="space-y-2">
                        <div className="flex items-center justify-center space-x-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                    </div>
                    <div className="mt-8 text-sm text-gray-500">
                        <p>From: <span className="font-semibold">{formData?.start || '—'}</span></p>
                        <p>To: <span className="font-semibold">{formData?.end || '—'}</span></p>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
} 