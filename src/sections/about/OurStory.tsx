import ourFarm from "../../assets/images/aboutSectionImg/our-story.jpeg";

export default function OurStory() {
  return (
    <>
        <section className='container mx-auto px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start  my-15'>
            <div className="order-2 lg:order-1">
                <img src={ourFarm} className="w-full h-87.5 object-cover rounded-xl"  alt="img"/>
            </div>
            <div className="order-1 lg:order-2 flex flex-col justify-center h-87.5 max-w-md">
                <p className="text-green-700 font-semibold uppercase">our story</p>
                <h2 className="text-3xl font-bold capitalize mt-2">our story</h2>
                <p className="text-gray-600 leading-8 mt-5">
                    Organic Food with a simple mission: to make fresh, organic food accessible to every family.
                    <br/>
                    We partner with trusted local farmers who share our passion for sustainable agriculture and quality.
                    <br/>
                    From our fields to your table, we are committed to delivering natural products that are good
                    for you and good for the planet.
                </p>
            </div>

        </section>
    </>
  )
}
