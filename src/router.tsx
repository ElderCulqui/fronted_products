import { createBrowserRouter } from 'react-router-dom';
import Layout from './layouts/Layout';
import Products, { action as updateAvailabilityAction, loader as productsLoader } from './pages/Products';
import NewProducts, { action as NewProductAction } from './pages/NewProducts';
import EditProducts, {loader as editProductLoader, action as editProductAction} from './pages/EditProducts';
import { action as deleteProductAction } from './components/ProductDetails';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Products />,
                loader: productsLoader,
                action: updateAvailabilityAction
            },
            {
                path: 'products/new',
                element: <NewProducts />,
                action: NewProductAction,
            },
            { 
                path: 'products/:id/edit',
                element: <EditProducts />,
                loader: editProductLoader,
                action: editProductAction
            },
            {
                path: 'products/:id/destroy',
                action: deleteProductAction
            }
        ]
    }
])