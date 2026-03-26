import { useNavigate } from "react-router-dom";

function BottomNav() {
  const navigate = useNavigate();

  return (
    <div className="bottom-nav">

      <div onClick={() => navigate("/")}>📇<span>Contacts</span></div>

      <div onClick={() => navigate("/history")}>📞<span>History</span></div>

      <div onClick={() => navigate("/add")}>➕<span>Add</span></div>

    </div>
  );
}

export default BottomNav;