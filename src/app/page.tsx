import Image from "next/image";
import styles from "./page.module.css";
import Topbar from "../components/Topbar";
import Sidebar from "../components/Sidebar";
import TaskList from "../components/TaskList";

export default function Home() {
  return (
    <div className="app-layout">
      <Topbar />
      <Sidebar />
      <main className="main-content">
        <TaskList />
      </main>
    </div>
  );
}
