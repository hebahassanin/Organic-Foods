
import teamMember1 from "../../assets/images/aboutSectionImg/john-carter.jpeg";
import teamMember2 from "../../assets/images/aboutSectionImg/sarah-brown.jpeg";
import teamMember3 from "../../assets/images/aboutSectionImg/emaily-davis.jpeg";

export default function OurTeam() {
  const teamMembers = [
    {
      id:1,
      name:"john carter",
      position:"Founder & CEO",
      image:teamMember1,
      bio:"Passionate about bringing healthy food to every household."
    },
    {
      id:2,
      name:"sarah brown",
      position:"Co-Founder & CFO",
      image:teamMember2,
      bio:"Working closely with farmers to ensure best quality produce"
    },
    {
      id:3,
      name:"emily davis",
      position:"Nutrition Expert",
      image:teamMember3,
      bio:"Helping our customers make healthier food choices every day."
    }
  ]
  return (
    <>
     <section className='my-10'>
        <div className="text-center mb-7">
            <p className='text-green-600 uppercase font-semibold'>Our Team</p>
            <h2 className="text-3xl font-bold capitalize mt-2">Meet Our Team</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-10 container mx-auto">
            
          {teamMembers.map((member)=>(
          <div key={member.id} className="flex border-2 border-gray-200 rounded-2xl
           shadow-md gap-5 items-center p-2 hover:-translate-y-2 hover:shadow-lg 
           transition-all duration-400 mb-2">
            <img src={member.image} className="w-32 h-32 object-cover rounded-2xl" alt={member.name} />
            <div className="flex flex-col max-w-sm">
              <h3 className="text-xl font-bold mb-1 capitalize">{member.name}</h3>
              <p className="text-green-600 font-semibold mb-3">{member.position}</p>
              <p className="text-gray-600">{member.bio}</p>
            </div>
            </div>
          ))}
                

           

        </div>
     </section>
    </>
  )
}
