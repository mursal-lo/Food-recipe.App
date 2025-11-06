// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";

// const MealInfo = () => {
//     const { mealid } = useParams();
//     const [info, setInfo] = useState(null);

//     useEffect(() => {
//         if (!mealid) return;

//         const getInfo = async () => {
//             try {
//                 const res = await fetch(
//                     `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`
//                 );
//                 const jsonData = await res.json();
//                 setInfo(jsonData.meals ? jsonData.meals[0] : null);
//             } catch (err) {
//                 console.error("Error fetching meal info:", err);
//                 setInfo(null);
//             }
//         };

//         getInfo();
//     }, [mealid]);

//     return (
//         <div>
//             {!info ? (
//                 <p>Data Not Found</p>
//             ) : (
//                 <div className="mealInfo">
//                     <img src={info.strMealThumb} alt={info.strMeal} />
//                     <div className="info">
//                         <h1>Recipe Details</h1>
//                         <button>{info.strMeal}</button>
//                         <h3>Instructions</h3>
//                         <p>{info.strInstructions}</p>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default MealInfo;





import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const MealInfo = () => {
  const { mealid } = useParams();
  const [info, setInfo] = useState(null);

  useEffect(() => {
    if (!mealid) return;

    const getInfo = async () => {
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`
        );
        const jsonData = await res.json();
        setInfo(jsonData.meals ? jsonData.meals[0] : null);
      } catch (err) {
        console.error("Error fetching meal info:", err);
        setInfo(null);
      }
    };

    getInfo();
  }, [mealid]);

  return (
    <div>
      {!info ? (
        <p>Data Not Found</p>
      ) : (
        <div className="mealInfo">
          <img src={info.strMealThumb} alt={info.strMeal} />
          <div className="info">
            <h1>Recipe Details</h1>
            <button>{info.strMeal}</button>
            <h3>Instructions</h3>
            <p>{info.strInstructions}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MealInfo;
