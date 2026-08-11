import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";

export default function Rating({ rating}: { rating: number }) {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} className="text-yellow-400" />);
    }else if(rating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
    } else { 
      stars.push(<FaRegStar key={i} className="text-gray-300" />);
    }
  }

  return <div className="flex items-center gap-2 my-3">
          {stars} 
          <span className="text-sm text-gray-500">( {rating} )</span>
        </div>;
}