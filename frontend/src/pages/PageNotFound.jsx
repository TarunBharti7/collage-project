import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const PageNotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 to-pink-600 text-white">
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="text-center"
            >
                <h1 className="text-8xl font-bold mb-6">404</h1>
                <p className="text-2xl mb-8">Oops! The page you’re looking for doesn’t exist.</p>
                <Link to="/" className="bg-white text-pink-600 py-3 px-8 rounded-full text-lg font-semibold shadow-lg hover:bg-pink-700 hover:text-white transition-all">
                    Go Back Home
                </Link>
            </motion.div>
        </div>
    );
};

export default PageNotFound;
