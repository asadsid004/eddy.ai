import { Logout } from "@/components/logout-button";

const DashboardPage = () => {
  return (
    <div className="flex items-center justify-between p-10">
      Dashboard
      <Logout />
    </div>
  );
};

export default DashboardPage;
