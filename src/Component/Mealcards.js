// import React from "react";
// import { NavLink } from "react-router-dom";

// const Mealcards = ({ detail }) => {
//   return (
//     <div className="meals">
//       {!detail || detail.length === 0
//         ? ""
//         : detail.map((curItem) => (
//             <div className="mealsImg" key={curItem.idMeal}>
//               <img src={curItem.strMealThumb} alt={curItem.strMeal} />
//               <p>{curItem.strMeal}</p>
//               {/* ✅ Fix NavLink path */}
//               <NavLink to={`/${curItem.idMeal}`}>
//                 <button>Recipe</button>
//               </NavLink>
//             </div>
//           ))}
//     </div>
//   );
// };

// export default Mealcards;





import React from "react";
import { NavLink } from "react-router-dom";

const Mealcards = ({ detail }) => {
  return (
    <div className="meals">
      {!detail || detail.length === 0
        ? ""
        : detail.map((curItem) => (
            <div className="mealsImg" key={curItem.idMeal}>
              <img src={curItem.strMealThumb} alt={curItem.strMeal} />
              <p>{curItem.strMeal}</p>
              <NavLink to={`/${curItem.idMeal}`}>
                <button>Recipe</button>
              </NavLink>
            </div>
          ))}
    </div>
  );
};

export default Mealcards;
