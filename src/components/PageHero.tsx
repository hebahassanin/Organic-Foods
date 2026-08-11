import type { PageHeroProps } from "../types";


export default function PageHero({ title, subtitle, description, image, buttonText }: PageHeroProps) {
  return (
    <>
    <section className="min-h-[50vh] md:min-h-[60vh] lg:min-h-[80vh] bg-cover bg-bottom
     flex items-center mt-16"
      style={{ backgroundImage: `url(${image})` }}>
        <div className="container mx-auto px-10">
            <div className=" max-w-xs lg:max-w-sm">
                <p className="text-green-700 font-semibold uppercase">
                    {subtitle}
                </p>

                <h1 className="text-4xl font-bold mt-3">
                    {title}
                </h1>

                <p className="mt-5 text-gray-700 leading-8">
                    {description}
                </p>

               { buttonText && (
                    <button className="my-8 lg:mt-8 lg:mb-0 bg-green-700 text-white px-6 py-3 rounded-lg">
                        {buttonText}
                    </button>
                )}
            </div>
        </div>
    </section>
    </>
  )
}
