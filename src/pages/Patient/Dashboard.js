import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import Sidebar from "../../components/Sidebar";
import DashboardCards from "../../components/DashboardCards";

export default function PatientDashboard() {
  const { user } = useContext(AuthContext);

  const cards = [
    { title: "Upcoming Appointments", description: "2 appointments scheduled this week." },
    { title: "Prescriptions", description: "3 active prescriptions." },
    { title: "Health Reports", description: "Latest heart rate: 78 bpm." },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar role={user?.role} />
      <main style={{ marginLeft: "240px", padding: "20px", flexGrow: 1 }}>
        <h2>Welcome, {user?.email}</h2>
        <p>Here’s an overview of your health activity.</p>
        <DashboardCards cards={cards} />
      </main>
    </div>
  );
}
