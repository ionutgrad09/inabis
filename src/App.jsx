import {Navigate, Route, Routes, useLocation} from "react-router-dom";
import {AnimatePresence, MotionConfig} from "framer-motion";
import {Box} from "@mui/material";
import AppBar from "./components/AppBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Contact from "./pages/Contact";

function App() {
    const location = useLocation();

    return (
        <MotionConfig reducedMotion="user">
            <Box sx={{minHeight: "100vh", display: "flex", flexDirection: "column", overflowX: "clip"}}>
                <AppBar/>
                <Box sx={{flexGrow: 1}}>
                    <AnimatePresence mode="wait">
                        <Routes location={location} key={location.pathname}>
                            <Route path="/" element={<Home/>}/>
                            <Route path="/products" element={<Products/>}/>
                            <Route path="/products/:slug" element={<ProductDetail/>}/>
                            <Route path="/contact" element={<Contact/>}/>
                            <Route path="*" element={<Navigate to="/" replace/>}/>
                        </Routes>
                    </AnimatePresence>
                </Box>
                <Footer/>
            </Box>
        </MotionConfig>
    );
}

export default App;
