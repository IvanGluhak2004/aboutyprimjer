import "./_side-nav.scss";
import React, { useState } from "react";

const SideNav = () => {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  const handleToggle = () => {
    if (open) {
      setClosing(true);
      setTimeout(() => {
        setOpen(false);
        setClosing(false);
      }, 800);
    } else {
      setOpen(true);
    }
  };

  return (
    <div className="side-nav">
      <div className="section-title">
        <h3>Category</h3>
      </div>
      <div className="accordion">
        <div className="accordion-item individual-category">
          <div className="accordion-header">
            <button
              className="accordion-button"
              onClick={handleToggle}
              aria-expanded={open}
            >
              <div className="category-title">
                <a href="#">Men</a>
              </div>
            </button>
          </div>
          {(open || closing) && (
            <div
              className={`accordion-collapse show${closing ? " closing" : ""}`}
            >
              <div className="accordion-body">
                <ul>
                  {[
                    "Clothing",
                    "Footwear",
                    "T-shirts",
                    "Jeans",
                    "Accessories",
                  ].map((item, idx) => (
                    <li
                      className="sub-items"
                      key={item}
                      style={{
                        opacity: 0,
                        animation: `${
                          closing ? "fadeOut" : "fadeIn"
                        } 0.4s ease forwards`,
                        animationDelay: `${idx * 0.15 + 0.2}s`,
                      }}
                    >
                      <a href="#">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SideNav;
