
import { Link } from 'react-router-dom'
import Header from '../../components/Header'
import { categories } from '../../data/categories'

export default function CategoriesSection() {
  return (
    <>
      <section className="container mx-auto px-10 my-10">
        <Header title="Categories"/>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">

          {categories.map((category)=>(

            // card to every category
            <div key={category.id} className='bg-white border-2 border-gray-200
             rounded-xl shadow-md overflow-hidden  mb-3 py-5 hover:-translate-y-2
             hover:shadow-xl transition-all duration-300'>
                <img src={category.image} alt={category.title} 
                className='rounded-full w-40 h-40 object-cover mb-3 mx-auto border-2 border-gray-200' />
              
              <div className='text-center px-5 mb-3'>
                <h3 className='text-2xl font-semibold mb-7'>{category.title}</h3>
                <Link to={`/products?category=${category.slug}`} className='w-full text-xl tracking-wide
                 text-white capitalize font-semibold bg-green-600 border rounded-xl py-3 px-3
                  hover:bg-green-700 transition-colors duration-300 cursor-pointer'>
                  view products
                </Link>
              </div>
              
            </div>
          ))}
        </div>
    </section>
    </>
  )
}
