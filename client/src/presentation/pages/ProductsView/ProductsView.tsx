import './ProductsView.css';
import MainLayout from '../../components/Layout/MainLayout/MainLayout';
import SideBar from '../../components/Layout/SideBar/SideBar';
import Products from '../../components/Shared/Products/Products';
import ProductsViewVM from './ProductsViewVM';

export default function ProductsView() {
    const { products, errors, handleSubmit, register, addNewProduct } = ProductsViewVM();

    return (
        <main className='ProductsView'>
            <SideBar />
            <MainLayout>
                <p className='title'>Productos</p>
                <div className='container'>
                    <Products isEditable products={products} />

                    <form onSubmit={handleSubmit(addNewProduct)}>
                        <p className='title'>Añadir un nuevo producto</p>
                        <div className='inp-cont'>
                            <p>Nombre del producto</p>
                            <input
                                className={errors.name && "error"}
                                {...register('name', { required: 'se requiere este campo' })}
                                type="text" placeholder='ej. Moca' />
                            {errors.name && <p className='error'>{errors.name.message?.toString()}</p>}
                        </div>
                        <div className='inp-cont'>
                            <p>Precio</p>
                            <input
                                className={errors.price && "error"}
                                {...register('price', {
                                    required: "Se requiere este campo",
                                    pattern: {
                                        value: /^\d+(\.\d{1,2})?$/,
                                        message: "Ingresa un precio válido (ej. 10.50)"
                                    },
                                    min: {
                                        value: 0.01,
                                        message: "El precio debe ser mayor a cero"
                                    }
                                })}
                                type="number" placeholder='xx.xx' />
                            {errors.price && <p className='error'>{errors.price.message?.toString()}</p>}
                        </div>
                        <div className='inp-cont'>
                            <p>Categoría</p>
                            <select
                                className={errors.category && "error"}
                                {...register('category', { required: 'se requiere este campo' })} >
                                <option value="food">Comida</option>
                                <option value="drink">Bebida</option>
                                <option value="dessert">Postre</option>
                                <option value="bakery">Panadería</option>
                                <option value="snack">Snack</option>
                                <option value="complement">Complemento</option>
                            </select>
                            {errors.category && <p className='error'>{errors.category.message?.toString()}</p>}
                        </div>
                        <button className='primary-button'>Agregar</button>
                    </form>
                </div>
            </MainLayout>
        </main>
    );
}