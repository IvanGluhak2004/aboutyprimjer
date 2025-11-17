import "./_main-component.scss";
import SideNav from "../SideNav";
import Products from "../Products";
const MainComponent = () => {
  return (
    <div
      className="main-layout"
      style={{ display: "flex", alignItems: "flex-start", minHeight: "100vh" }}
    >
      <div style={{ minWidth: "15em" }}>
        <SideNav />
      </div>
      <div style={{ flex: 1 }}>
        <Products />
      </div>
    </div>
  );
};

export default MainComponent;
