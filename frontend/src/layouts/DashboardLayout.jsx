import Navbar from "../components/Navbar";

const DashboardLayout = ({ title, children }) => {
  return (
    <div>
      <Navbar />
      <div style={{ padding: "24px" }}>
        <h1>{title}</h1>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
