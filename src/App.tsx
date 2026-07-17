import ProfileCard from "./components/ProfileCard";

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#0b1533",
      }}
    >
      <ProfileCard />
    </div>
  );
}

export default App;