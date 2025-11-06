// import React, { useState } from "react";
// import Mealcards from "./Mealcards";

// const Mainpage = () => {
//   const [data, setData] = useState([]);
//   const [search, setSearch] = useState("");
//   const [msg, setMsg] = useState(""); // ✅ Added missing state

//   const handleInput = (event) => {
//     setSearch(event.target.value);
//   };

//   const myFun = async () => {
//     if (search.trim() === "") {
//       setMsg("Please enter something");
//       setData([]);
//       return;
//     }

//     try {
//       const res = await fetch(
//        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
//       );
//       const jsonData = await res.json();
//       setData(jsonData.meals || []);
//       if (!jsonData.meals) setMsg("No results found");
//       else setMsg("");
//     } catch (err) {
//       console.error(err);
//       setMsg("Error fetching data");
//     }
//   };

//   return (
//     <>
//       <div className="container">
//         <div className="searchBar">
//           <input
//             type="text"
//             placeholder="Enter Dish Name"
//             onChange={handleInput}
//             value={search}
//           />
//           <button onClick={myFun}>Search</button>
//         </div>
//         <div>
//           <h4 className="error">{msg}</h4>
//           <Mealcards detail={data} />
//         </div>
//       </div>
//     </>
//   );
// };

// export default Mainpage;



import React, { useState } from "react";
import Mealcards from "./Mealcards";

const Mainpage = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [msg, setMsg] = useState("");

  const handleInput = (event) => {
    setSearch(event.target.value);
  };

  const myFun = async () => {
    if (search.trim() === "") {
      setMsg("Please enter something");
      setData([]);
      return;
    }

    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      const jsonData = await res.json();
      setData(jsonData.meals || []);
      if (!jsonData.meals) setMsg("No results found");
      else setMsg("");
    } catch (err) {
      console.error(err);
      setMsg("Error fetching data");
    }
  };

  return (
    <div className="container">
      <div className="searchBar">
        <input
          type="text"
          placeholder="Enter Dish Name"
          onChange={handleInput}
          value={search}
        />
        <button onClick={myFun}>Search</button>
      </div>
      <h4 className="error">{msg}</h4>
      <Mealcards detail={data} />
    </div>
  );
};

export default Mainpage;
