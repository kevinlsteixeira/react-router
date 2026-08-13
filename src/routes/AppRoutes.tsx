import { Routes, Route } from "react-router";

import { Layout } from "../components/Layout";
import { Home } from "../pages/Home";
import { Product } from "../pages/Product";
import { NotFound } from "../pages/NotFound";
import { Detais } from "../pages/Details";

export function AppRoutes() {
    return(
        <Routes>
            <Route path="/" element={<Layout/>}>
                <Route path="/" index element= {<Home />} />
                <Route path="/products" index element= {<Product />} />
                <Route path="/details/:id" element={<Detais />} />
            </Route>
            
            <Route path="*" index element= {<NotFound/>}/>
        </Routes>
    )
}