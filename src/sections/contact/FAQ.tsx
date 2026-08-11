import { useState } from "react";
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from "react-icons/md";


export default function FAQ() {

     const [openIndex, setOpenIndex] = useState<number | null>(null);

    const items=[
        {
            id: 1,
            title: "How Long does delivery take?",
            content: `Delivery times may vary depending on your location 
            and the availability of the products. Typically, we aim to 
            deliver within 3-5 business days.`
        },
        {
          id: 2,
          title: "Are all products organic?",
          content: `Yes, we are committed to providing only organic products. 
          All our products are sourced from certified organic farms and suppliers.`  
        },
        {
            id: 3,
            title: "Can I return a product if I'm not satisfied?",
            content: `Yes, we have a return policy in place. If you're not 
            satisfied with a product, please contact our customer service 
            team within 7 days of receiving your order to initiate the return process.`
        }
    ]
  return (
    <>
    <section className="container mx-auto px-10 my-20">
        <div className="text-center mb-10">
            <p className="text-green-600 font-semibold uppercase text-xl tracking-wider">faq</p>
            <h2 className="text-3xl font-bold capitalize tracking-wider mt-2">frequently asked questions</h2>
        </div>

        <div className="max-w-xl mx-auto space-y-4">
            {items.map((item, index) => (
                <div key={item.id} className="border border-gray-400  rounded-lg">
                    <button aria-expanded={openIndex === index} onClick={() => setOpenIndex(openIndex === index ? null : index)}
                     className="w-full flex justify-between items-center bg-green-600 text-white
                      p-5 rounded-lg">
                        <span className="text-lg font-medium tracking-wider">{item.title}</span>
                        <span>{openIndex === index ? 
                         <MdOutlineKeyboardArrowUp /> : <MdOutlineKeyboardArrowDown />}
                        </span>
                    </button>
                    {openIndex === index && (
                        <div className={` overflow-hidden transition-all duration-500 ease-in-out
                         ${openIndex === index ? "max-h-40" : "max-h-0"}`}>
                        <p className="text-lg p-4 leading-8 border-gray-300 text-gray-600">
                            {item.content}
                        </p>
                        </div>
                    )}
                </div>
            ))}
        </div>
    </section>
    </>
  )
}
