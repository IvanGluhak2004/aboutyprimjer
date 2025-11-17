import { useSelector } from "react-redux";
import "./catnav.scss";
import React, { use } from "react";
import categorySlice from "../../store/slices/category/categoryslice";

const CatNav = () => {
  const categories = useSelector((state) => state.Category.categories);
  return (
    <div className="cat-nav-container container">
      <ul>
        {categories.map((category) => (
          <li className="list-items" key={category}>
            <a href="#">{category}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CatNav;
